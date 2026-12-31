// Turns an icon drawn with strokes and masks into plain filled paths: one path for each color, no
// masks, no strokes. That is what fonts, Unity, Android and most design tools can read.
//
// The geometry engine is Skia (pathkit-wasm). It is passed in, because Node and the browser load it
// in different ways: see load-skia.js.
import { contoursOf, orient } from './contours.js';
import { fillArea } from './fill-area.js';
import { SCALE, parsePath, writePath } from './path-data.js';

/** Small reader for the SVG that render.js writes. It does not aim to read any other file. */
function parseSvg(svg) {
  const root = { children: [] };
  const open = [root];
  const tags = /<(\/)?([a-zA-Z]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/)?>/g;
  for (const [, closing, name, text, empty] of svg.matchAll(tags)) {
    if (closing) {
      open.pop();
      continue;
    }
    const attributes = Object.fromEntries(
      [...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]),
    );
    const element = { name, attributes, children: [] };
    open.at(-1).children.push(element);
    if (!empty) open.push(element);
  }
  if (open.length !== 1) throw new Error('SVG element is not closed');
  return root.children[0];
}

// Skia breaks some shapes when two edges almost touch. When a result does not cover what it should, the
// shape is turned or moved by about a hundredth of a unit and the operation runs again.
const TURNS = [0, 1e-4, -1e-4, 2.3e-4, -2.3e-4, 5e-4, -5e-4, 9e-4, -9e-4];
const BOTH_TURNED = [0.013, -0.013, 0.11, -0.11, 0.37, -0.37];
const NUDGES = [
  [0, 0],
  [0.31, 0.17],
  [-0.23, 0.37],
  [0.41, -0.29],
  [-0.53, -0.47],
  [0.71, 0.13],
  [-0.11, 0.79],
];
const FILL_TOLERANCE = 0.1 * SCALE * SCALE; // curves are counted as short straight lines
/** More than curves can explain: part of the shape is missing or filled. */
const CLEARLY_WRONG = 0.5 * SCALE * SCALE;

/** With a sign on it, a base icon can leave crumbs behind. Pieces below this area are dropped. */
const CRUMB = 0.55 * SCALE * SCALE;

export function createFlattener(skia) {
  const verbs = {
    MOVE: skia.MOVE_VERB,
    LINE: skia.LINE_VERB,
    QUAD: skia.QUAD_VERB,
    CONIC: skia.CONIC_VERB,
    CUBIC: skia.CUBIC_VERB,
    CLOSE: skia.CLOSE_VERB,
  };
  const { UNION, DIFFERENCE, INTERSECT } = skia.PathOp;
  const CAPS = { butt: 'BUTT', round: 'ROUND', square: 'SQUARE' };
  const JOINS = { miter: 'MITER', round: 'ROUND', bevel: 'BEVEL' };
  const stats = { retried: 0, broken: 0 };

  // Skia objects live outside the JavaScript heap and have to be deleted by hand.
  let pool = [];
  const keep = (path) => {
    if (!path) throw new Error('Skia could not build a shape');
    pool.push(path);
    return path;
  };
  const release = () => {
    for (const path of pool) path.delete();
    pool = [];
  };
  const fromCommands = (commands) => keep(skia.FromCmds(commands));
  const copy = (path) => keep(path.copy());
  const empty = () => Object.assign(keep(skia.NewPath()), { area: 0 });

  /** Conic curves as quadratic ones; SVG has no conics. The error stays below 0.01 units. */
  function withoutConics(commands) {
    const out = [];
    let [x, y, startX, startY] = [0, 0, 0, 0];
    const split = ([from, control, to, weight], depth) => {
      if (!depth) {
        out.push([verbs.QUAD, ...control, ...to]);
        return;
      }
      const s = 1 / (1 + weight);
      const mix = (a, b, wa, wb) => a.map((v, i) => (v * wa + b[i] * wb) * s);
      const left = mix(from, control, 1, weight);
      const right = mix(control, to, weight, 1);
      const middle = from.map((v, i) => ((v + 2 * weight * control[i] + to[i]) * s) / 2);
      const nextWeight = Math.sqrt(0.5 + weight * 0.5);
      split([from, left, middle, nextWeight], depth - 1);
      split([middle, right, to, nextWeight], depth - 1);
    };
    for (const command of commands) {
      if (command[0] === verbs.CONIC) {
        const [, cx, cy, endX, endY, weight] = command;
        const u = weight - 1;
        const m = u / (4 * (2 + u));
        let error = Math.hypot(m * (x - 2 * cx + endX), m * (y - 2 * cy + endY));
        let depth = 0;
        for (; depth < 5 && error > 1; depth++) error /= 4;
        split([[x, y], [cx, cy], [endX, endY], weight], depth);
        [x, y] = [endX, endY];
        continue;
      }
      out.push(command);
      if (command[0] === verbs.MOVE)
        [x, y, startX, startY] = [...command.slice(1), ...command.slice(1)];
      else if (command[0] === verbs.CLOSE) [x, y] = [startX, startY];
      else [x, y] = command.slice(-2);
    }
    return out;
  }

  /** Same shape with holes in the opposite direction and a known area. */
  function normalize(path) {
    const contours = orient(contoursOf(path, verbs), verbs);
    const result = fromCommands(
      contours.flatMap((c) => [[verbs.MOVE, ...c.start], ...c.segments, [verbs.CLOSE]]),
    );
    result.area = contours.reduce((sum, c) => sum + c.area, 0);
    return result;
  }

  /**
   * Removes overlaps inside a path.
   * @returns {{ path: object, error: number } | null}  error: area that is too much or missing
   */
  function trySimplify(path) {
    const commands = path.toCmds();
    let result;
    if (commands.some(([verb]) => verb === verbs.CONIC)) {
      result = fromCommands(withoutConics(commands));
      result.setFillType(path.getFillType());
    } else {
      result = copy(path);
    }
    // Now and then Skia gives up on one exact position or, worse, fills the middle of a ring and says
    // nothing. So the result must cover what went in. Turned by a hundredth of a pixel it works.
    const wanted = fillArea(
      result.toCmds(),
      verbs,
      SCALE,
      result.getFillType() === skia.FillType.EVENODD,
    );
    let best = null;
    for (const angle of TURNS) {
      const turned = copy(result);
      if (angle) {
        turned.transform(1, -angle, 0, angle, 1, 0, 0, 0, 1);
        stats.retried++;
      }
      if (!turned.simplify()) continue;
      const path = normalize(turned);
      const error = Math.abs(path.area - wanted);
      if (!best || error < best.error) best = { error, path };
      if (error < FILL_TOLERANCE) break;
    }
    return best;
  }

  const isRight = (attempt) => attempt?.error < FILL_TOLERANCE;

  function simplify(path) {
    const attempt = trySimplify(path);
    if (!attempt) throw new Error('Skia could not simplify a shape');
    if (!isRight(attempt)) stats.broken++;
    return attempt.path;
  }

  function rotated(path, angle) {
    const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
    const result = copy(path);
    result.transform(cos, -sin, 0, sin, cos, 0, 0, 0, 1);
    return result;
  }

  function combine(a, b, operation) {
    if (!a) return operation === UNION ? b : empty();
    if (!a.area || !b.area) {
      if (operation === UNION) return a.area ? a : b;
      return operation === DIFFERENCE ? a : empty();
    }
    // Holes run the other way round, so both outlines together cover exactly the union.
    const both = [...a.toCmds(), ...b.toCmds()];
    const union = fillArea(both, verbs, SCALE, false);
    const shared = a.area + b.area - union;
    const wanted = { [UNION.value]: union, [DIFFERENCE.value]: a.area - shared }[operation.value];
    let best = null;
    for (const [dx, dy] of NUDGES) {
      let moved = b;
      if (dx || dy) {
        moved = copy(b);
        moved.transform(1, 0, dx, 0, 1, dy, 0, 0, 1);
        stats.retried++;
      }
      const result = skia.MakeFromOp(a, moved, operation);
      if (!result) continue;
      const path = normalize(keep(result));
      const error = Math.abs(path.area - (wanted ?? shared));
      if (!best || error < best.error) best = { error, path };
      if (error < FILL_TOLERANCE) return path;
    }
    // Moving one of them does not always help. Both turned together, and the result turned back, does.
    for (const angle of best?.error < CLEARLY_WRONG ? [] : BOTH_TURNED) {
      stats.retried++;
      const result = skia.MakeFromOp(rotated(a, angle), rotated(b, angle), operation);
      if (!result) continue;
      const path = normalize(rotated(keep(result), -angle));
      const error = Math.abs(path.area - (wanted ?? shared));
      if (!best || error < best.error) best = { error, path };
      if (error < FILL_TOLERANCE) return path;
    }
    if (!best) throw new Error('Skia could not combine two shapes');
    stats.broken++;
    return best.path;
  }

  /** Applies the transform attribute of an element. Icons use translate and a vertical scale only. */
  function applyTransform(path, { attributes }) {
    const text = attributes.transform || '';
    const move = text.match(/translate\(([-\d.]+) ([-\d.]+)\)/);
    const stretch = text.match(/scale\(1 ([-\d.]+)\)/);
    const [x, y] = move ? [+move[1], +move[2]] : [0, 0];
    const scaleY = stretch ? +stretch[1] : 1;
    if (!x && !y && scaleY === 1) return path;
    const result = copy(path);
    result.transform(1, 0, x * SCALE, 0, scaleY, y * SCALE, 0, 0, 1);
    return simplify(result);
  }

  function expand(outline, attributes, share) {
    const line = copy(outline);
    const drawn = line.stroke({
      width: +attributes['stroke-width'] * SCALE * share,
      cap: skia.StrokeCap[CAPS[attributes['stroke-linecap'] || 'butt']],
      join: skia.StrokeJoin[JOINS[attributes['stroke-linejoin'] || 'miter']],
      miter_limit: +(attributes['stroke-miterlimit'] || 4),
    });
    if (!drawn) throw new Error('Skia could not expand a stroke');
    return line;
  }

  /**
   * Outline of a line. Where Skia fails on all of it, every piece is done alone and joined. A line whose
   * two ends just touch comes out as a filled ring: a hair thinner or thicker it is right.
   */
  function strokeShape(outline, attributes) {
    const line = expand(outline, attributes, 1);
    const pieces = [];
    for (const command of outline.toCmds()) {
      if (command[0] === verbs.MOVE) pieces.push([]);
      pieces.at(-1).push(command);
    }
    if (pieces.length < 2) {
      for (const share of [1, 0.996, 1.004]) {
        const attempt = trySimplify(expand(outline, attributes, share));
        if (attempt?.error < CLEARLY_WRONG) return attempt.path;
      }
      return simplify(line);
    }
    const attempt = trySimplify(line);
    if (isRight(attempt)) return attempt.path;
    return pieces
      .map((piece) => strokeShape(fromCommands(piece), attributes))
      .reduce((whole, piece) => combine(whole, piece, UNION));
  }

  /** Filled shapes of one element as [color, path]; a stroke becomes the shape of its line. */
  function shapesOf(element) {
    if (element.name === 'g') {
      return element.children
        .flatMap(shapesOf)
        .map(([color, path]) => [color, applyTransform(path, element)]);
    }
    const { attributes } = element;
    let data = attributes.d;
    if (element.name === 'circle') {
      const [cx, cy, r] = [+attributes.cx, +attributes.cy, +attributes.r];
      data = `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
    }
    const outline = fromCommands(parsePath(data, verbs));
    const fill = attributes.fill ?? '#000';
    const shapes = [];
    if (fill !== 'none') shapes.push([fill, simplify(outline)]);
    if (attributes.stroke && attributes.stroke !== 'none') {
      shapes.push([attributes.stroke, strokeShape(outline, attributes)]);
    }
    return shapes.map(([color, path]) => [color, applyTransform(path, element)]);
  }

  /** Visible area of each mask. White adds to it, black takes away. */
  function readMasks(root) {
    const masks = {};
    const visit = (element) => {
      if (element.name !== 'mask') {
        element.children.forEach(visit);
        return;
      }
      let area = null;
      for (const child of element.children) {
        for (const [color, path] of shapesOf(child)) {
          area = combine(area, path, color === '#fff' ? UNION : DIFFERENCE);
        }
      }
      masks[element.attributes.id] = area;
    };
    visit(root);
    return masks;
  }

  /**
   * @param {string} svg  output of render()
   * @param {object} [options]
   * @param {boolean} [options.hasSign]  the icon has a sign in its corner
   * @returns {[color: string, data: string][]} one path for each color, back to front
   */
  function flatten(svg, { hasSign = false } = {}) {
    try {
      const root = parseSvg(svg);
      const masks = readMasks(root);
      const layers = [];

      const visit = (element, activeMasks, parents) => {
        if (element.name === 'mask') return;
        const { mask } = element.attributes;
        const applied = mask ? [...activeMasks, masks[mask.match(/#(\w+)/)[1]]] : activeMasks;
        if (element.name !== 'path' && element.name !== 'circle') {
          const next = element.attributes.transform ? [element, ...parents] : parents;
          for (const child of element.children) visit(child, applied, next);
          return;
        }
        for (const [color, shape] of shapesOf(element)) {
          let path = shape;
          for (const parent of parents) path = applyTransform(path, parent);
          for (const area of applied) path = combine(path, area, INTERSECT);
          for (const layer of layers) {
            if (layer.color !== color) layer.path = combine(layer.path, path, DIFFERENCE);
          }
          const same = layers.find((layer) => layer.color === color);
          if (same) same.path = combine(same.path, path, UNION);
          else layers.push({ color, path });
        }
      };
      visit(root, [], []);

      return layers
        .map(({ color, path }) => {
          const contours = contoursOf(path, verbs).filter(
            (c) => !hasSign || c.isHole || Math.abs(c.area) >= CRUMB,
          );
          return [color, writePath(orient(contours, verbs), verbs)];
        })
        .filter(([, data]) => data);
    } finally {
      release();
    }
  }

  /** Area that path data covers, in square grid units. */
  function areaOf(data) {
    try {
      return normalize(fromCommands(parsePath(data, verbs))).area / SCALE / SCALE;
    } finally {
      release();
    }
  }

  return { flatten, areaOf, stats };
}
