// Makes room for a sign in the corner of an icon.
//
// Cutting the shape of the sign out of the finished drawing would slice lines lengthwise and leave
// splinters. Instead every line ends before the room, square to its own direction, or stays whole.
// Only filled areas are cut, because they have no lines to protect.
import { round } from './geometry.js';

const PARAMETERS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };

/**
 * The room as a list of simple shapes around the center of the sign. Everything toward the corner of
 * the icon is open too, so that no crumbs stay behind the sign.
 *   box      [left, top, corner radius]
 *   capsule  [x1, y1, x2, y2, radius]
 */
export function createRoom(shapes, centerX, centerY, flip) {
  const distances = {
    box(x, y, [left, top, corner]) {
      const u = left - x + corner;
      const v = top - y + corner;
      return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0) - corner;
    },
    capsule(x, y, [x1, y1, x2, y2, r]) {
      const [dx, dy] = [x2 - x1, y2 - y1];
      const t = ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy);
      const s = Math.max(0, Math.min(1, t));
      return Math.hypot(x - x1 - dx * s, y - y1 - dy * s) - r;
    },
  };
  const side = flip ? -1 : 1;
  /** How far a point is from the room; negative inside it. */
  const distance = (x, y) =>
    Math.min(
      ...shapes.map(([kind, ...size]) =>
        distances[kind](x - centerX, (y - centerY) * (kind === 'box' ? side : 1), size),
      ),
    );

  const place = `translate(${centerX} ${centerY})`;
  const drawings = {
    box: ([left, top, r]) =>
      `<path transform="${place}${flip ? ' scale(1 -1)' : ''}" d="M9 ${round(top)}H${round(left + r)}A${round(r)} ${round(r)} 0 0 0 ${round(left)} ${round(top + r)}V9H9z" fill="#000"/>`,
    capsule: ([x1, y1, x2, y2, r]) =>
      `<path transform="${place}" d="M${x1} ${y1}L${x2} ${y2}" fill="none" stroke="#000" stroke-width="${round(r * 2)}" stroke-linecap="round" stroke-linejoin="round"/>`,
  };
  const cover = shapes.map(([kind, ...size]) => drawings[kind](size)).join('');
  return { distance, cover };
}

/** The room of a slash from corner to corner: `reach` on both sides of its middle. */
export function createSlashRoom(end, side, reach) {
  const capsule = ['capsule', -end, -end * side, end, end * side, reach];
  return { ...createRoom([capsule], 12, 12), across: reach };
}

// ---- Paths as pieces that can be cut anywhere ----

const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Straight line or Bézier curve through control points. */
function curve(points) {
  /** De Casteljau: the control points of both halves. */
  const splitAt = (list, t) => {
    const left = [list[0]];
    const right = [list.at(-1)];
    let row = list;
    while (row.length > 1) {
      row = row.slice(1).map((b, i) => mix(row[i], b, t));
      left.push(row[0]);
      right.unshift(row.at(-1));
    }
    return [left, right];
  };
  const letter = { 2: 'L', 3: 'Q', 4: 'C' }[points.length];
  return {
    at: (t) => splitAt(points, t)[0].at(-1),
    part(from, to) {
      const [head] = splitAt(points, to);
      const [, piece] = splitAt(head, to ? from / to : 0);
      return (
        letter +
        piece
          .slice(1)
          .map((point) => point.map(round).join(' '))
          .join(' ')
      );
    },
  };
}

function arc([x0, y0], rx, ry, turn, large, sweep, [x1, y1]) {
  const tilt = (turn * Math.PI) / 180;
  const [cos, sin] = [Math.cos(tilt), Math.sin(tilt)];
  const [dx, dy] = [(x0 - x1) / 2, (y0 - y1) / 2];
  const [px, py] = [cos * dx + sin * dy, cos * dy - sin * dx];
  const stretch = Math.sqrt(Math.max(1, (px / rx) ** 2 + (py / ry) ** 2));
  const [a, b] = [rx * stretch, ry * stretch];
  const below = (a * py) ** 2 + (b * px) ** 2;
  const k = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, ((a * b) ** 2 - below) / below));
  const [u, v] = [(k * a * py) / b, (-k * b * px) / a];
  const cx = cos * u - sin * v + (x0 + x1) / 2;
  const cy = sin * u + cos * v + (y0 + y1) / 2;
  const start = Math.atan2((py - v) / b, (px - u) / a);
  let span = Math.atan2((-py - v) / b, (-px - u) / a) - start;
  if (span < 0 && sweep) span += 2 * Math.PI;
  else if (span > 0 && !sweep) span -= 2 * Math.PI;
  const at = (t) => {
    const angle = start + span * t;
    const [p, q] = [a * Math.cos(angle), b * Math.sin(angle)];
    return [cx + cos * p - sin * q, cy + sin * p + cos * q];
  };
  return {
    at,
    part(from, to) {
      const isLarge = Math.abs(span * (to - from)) > Math.PI ? 1 : 0;
      return `A${round(a)} ${round(b)} ${turn} ${isLarge} ${sweep} ${at(to).map(round).join(' ')}`;
    },
  };
}

/** Path data as a list of { pieces, closed }. */
function parse(data) {
  const contours = [];
  let [point, start, contour, handle] = [[0, 0], [0, 0], null, null];
  for (const [, letter, text] of data.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const kind = letter.toUpperCase();
    const relative = letter !== kind;
    if (kind === 'Z') {
      if (Math.hypot(point[0] - start[0], point[1] - start[1]) > 0.002) {
        contour.pieces.push(curve([point, start]));
      }
      contour.closed = true;
      point = start;
      continue;
    }
    const all = (text.match(/-?\d*\.?\d+/g) || []).map(Number);
    const size = PARAMETERS[kind];
    if (!size) throw new Error(`Path command ${letter} is not supported behind a sign`);
    for (let i = 0; i < all.length; i += size) {
      const n = all.slice(i, i + size);
      const from = point;
      const mirrored = handle ? [2 * from[0] - handle[0], 2 * from[1] - handle[1]] : from;
      handle = null;
      const [ox, oy] = relative ? from : [0, 0];
      if (kind === 'H') point = [n[0] + ox, from[1]];
      else if (kind === 'V') point = [from[0], n[0] + oy];
      else point = [n[size - 2] + ox, n[size - 1] + oy];
      if (kind === 'M' && !i) {
        start = point;
        contour = { pieces: [], closed: false };
        contours.push(contour);
      } else if (kind === 'A') {
        // An arc that ends where it starts is left out: that is the rule of SVG, and it has no center.
        if (from[0] !== point[0] || from[1] !== point[1]) {
          contour.pieces.push(arc(from, n[0], n[1], n[2], n[3], n[4], point));
        }
      } else if (kind === 'C' || kind === 'S' || kind === 'Q') {
        const controls = kind === 'S' ? [mirrored] : [];
        for (let j = 0; j < size - 2; j += 2) controls.push([n[j] + ox, n[j + 1] + oy]);
        if (kind !== 'Q') handle = controls.at(-1);
        contour.pieces.push(curve([from, ...controls, point]));
      } else contour.pieces.push(curve([from, point]));
    }
  }
  return contours;
}

const SAMPLE = 0.1;

/** Points along a contour with the direction to its left, close enough to measure with. */
function sample({ pieces }) {
  const samples = [];
  pieces.forEach((piece, index) => {
    const [a, m, b] = [piece.at(0), piece.at(0.5), piece.at(1)];
    const length = Math.hypot(m[0] - a[0], m[1] - a[1]) + Math.hypot(b[0] - m[0], b[1] - m[1]);
    const count = Math.max(2, Math.ceil(length / SAMPLE));
    for (let i = 0; i <= count; i++) samples.push(spot(piece, index, i / count));
  });
  return samples;
}

function spot(piece, index, t) {
  const [x, y] = piece.at(t);
  const [before, after] = [piece.at(Math.max(0, t - 0.001)), piece.at(Math.min(1, t + 0.001))];
  const [dx, dy] = [after[0] - before[0], after[1] - before[1]];
  const length = Math.hypot(dx, dy) || 1;
  return { index, t, x, y, normal: [-dy / length, dx / length] };
}

/** Whether a point is inside a closed shape (nonzero rule). */
function contains(outlines, x, y) {
  let winding = 0;
  for (const points of outlines) {
    points.forEach((a, i) => {
      const b = points[(i + 1) % points.length];
      if (a.y <= y === b.y <= y) return;
      if (a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x) > x) winding += b.y > a.y ? 1 : -1;
    });
  }
  return winding !== 0;
}

/** Whether filled path data reaches into the room, by more than `depth`. */
export const touches = (data, room, depth = 0) =>
  parse(data).some((contour) => sample(contour).some(({ x, y }) => room.distance(x, y) < -depth));

/**
 * What becomes of a small part, such as a dot or a tire. Half of one says nothing, so it is there or not.
 * On a slash there is a third way: a round one in the middle, such as the pupil of an eye, stays whole and
 * the slash runs over it, and a larger one is cut.
 *
 * @returns {'kept' | 'lost' | 'under'}  under: whole, below the slash
 */
export function fateOf(data, room) {
  const points = parse(data).flatMap(sample);
  const range = (axis) => {
    const all = points.map((point) => point[axis]);
    return [Math.min(...all), Math.max(...all)];
  };
  const [[left, right], [top, bottom]] = [range('x'), range('y')];
  const [width, height] = [right - left, bottom - top];
  const size = Math.max(width, height);
  if (!touches(data, room, 0.3)) return 'kept';
  if (!room.across) return size >= 7 ? 'kept' : 'lost';
  const isRound = /a/i.test(data) && Math.abs(width - height) < 0.2;
  const middle = room.distance((left + right) / 2, (top + bottom) / 2);
  if (isRound && middle < -room.across + 0.6) return size > 3.4 ? 'under' : 'lost';
  const longest = Math.max(...points.map(({ x, y }) => room.distance(x, y)));
  return longest > 2.6 ? 'kept' : 'lost';
}

/**
 * Where an edge of a filled area comes close to the room, a splinter of the area would stay between
 * them. This covers it, so that the area ends bluntly, as wide as `least`.
 *
 * @param {string} data    the edge, or the middle of a line that is cut out of the area
 * @param {number} weight  thickness of that line, 0 for an edge
 */
export function closeGaps(data, room, weight, least) {
  const shapes = [];
  const outlines = parse(data).map(sample);
  for (const points of outlines) {
    let strip = [];
    let before = null;
    let touching = false;
    const finish = () => {
      // Only the end of a line comes close: closing that would cut a hairline into the area.
      const isPoint = weight && !touching && strip.length * SAMPLE < 0.8;
      if (strip.length > 1 && !isPoint) {
        shapes.push([...strip.map(([a]) => a), ...strip.map(([, b]) => b).reverse()]);
      }
      strip = [];
      touching = false;
    };
    for (const { x, y } of points) {
      const gap = room.distance(x, y);
      const slope = [
        (room.distance(x + 0.01, y) - gap) / 0.01,
        (room.distance(x, y + 0.01) - gap) / 0.01,
      ];
      const toward = (d) => [round(x - slope[0] * d), round(y - slope[1] * d)];
      // From behind the edge to just inside the room.
      const across = [toward(-0.5), toward(Math.max(gap, 0) + 0.1)];
      const isSplinter =
        gap > 0 && gap < weight / 2 + least && (weight || contains(outlines, ...toward(0.06)));
      if (isSplinter) {
        if (!strip.length && before) {
          strip.push(before);
          touching = true;
        }
        strip.push(across);
      } else {
        if (strip.length && gap <= 0) {
          strip.push(across);
          touching = true;
        }
        finish();
      }
      before = gap <= 0 ? across : null;
    }
    finish();
  }
  return shapes
    .map((points) => `<path d="M${points.map((q) => q.join(' ')).join('L')}z" fill="#000"/>`)
    .join('');
}

/**
 * Leaves out the parts of a line that the room would cut.
 *
 * @param {string} data
 * @param {object} room              from createRoom
 * @param {object} options
 * @param {number} options.weight    thickness of the line
 * @param {number} options.contrast  thickness of horizontals relative to verticals
 * @param {boolean} options.inner    the line lies inside the closed outline instead of on it
 * @param {boolean} options.round    the ends will be round, so they stop half a line earlier
 * @returns {{ data: string, whole: boolean, ends: { x: number, y: number, r: number }[] }}
 */
export function endBefore(data, room, { weight, contrast = 1, inner, round: roundEnds }) {
  const contours = parse(data);
  const outlines = contours.map(sample);
  let whole = true;
  let out = '';
  const ends = [];

  contours.forEach(({ pieces, closed }, number) => {
    const samples = outlines[number];
    let side = 0;
    if (inner) {
      const { x, y, normal } = samples[Math.floor(samples.length / 3)];
      side = contains(outlines, x + normal[0] * 0.05, y + normal[1] * 0.05) ? 1 : -1;
    }
    /** Center and thickness of the line at one spot, and how much room it has. */
    const measure = ({ x, y, normal }) => {
      const width = weight * Math.hypot(normal[0], normal[1] * contrast);
      const [cx, cy] = [0, 1].map((k) => [x, y][k] + (normal[k] * side * width) / 2);
      return { x: cx, y: cy, width, distance: room.distance(cx, cy) };
    };
    // Close to a corner the inner line of one edge reaches into the next edge. Nothing is measured there.
    const inCorner = (place) => {
      if (!inner) return false;
      const { x, y, width, distance } = measure(place);
      if (distance > width * 2) return false;
      return outlines.some((points) =>
        points.some((point) => Math.hypot(point.x - x, point.y - y) < width * 0.485),
      );
    };
    const corner = samples.map(inCorner);
    if (corner.every(Boolean)) corner.fill(false);
    const spare = (place) => {
      const { width, distance } = measure(place);
      return distance - width * 0.25;
    };

    const free = samples.map((place) => spare(place) > 0);
    // A corner stays when the lines on both sides of it do.
    const beyond = (i, step) => {
      let j = i;
      while (corner[j]) {
        j += step;
        if (closed) j = (j + samples.length) % samples.length;
        else if (j < 0 || j >= samples.length) return true;
      }
      return free[j];
    };
    const settled = free.map((isFree, i) => (corner[i] ? beyond(i, -1) && beyond(i, 1) : isFree));
    free.splice(0, free.length, ...settled);
    if (free.every(Boolean)) {
      out +=
        write(pieces, { index: 0, t: 0 }, { index: pieces.length - 1, t: 1 }) + (closed ? 'z' : '');
      return;
    }
    whole = false;

    const runs = [];
    free.forEach((isFree, i) => {
      if (isFree && !free[i - 1]) runs.push([i, i]);
      if (isFree) runs.at(-1)[1] = i;
    });
    const last = samples.length - 1;
    // A closed outline has no beginning: join the runs on both sides of its first point.
    if (closed && runs.length > 1 && runs[0][0] === 0 && runs.at(-1)[1] === last) {
      runs[0][0] = runs.pop()[0] - samples.length;
    }
    const wrap = (i) => (i + samples.length) % samples.length;

    /** Exact place between a free sample and its neighbor inside the room. */
    const border = (from, step) => {
      const a = samples[wrap(from)];
      const b = samples[wrap(from + step)];
      if (a.index !== b.index || corner[wrap(from + step)]) return a;
      let [near, far] = [a.t, b.t];
      for (let i = 0; i < 12; i++) {
        const middle = (near + far) / 2;
        if (spare(spot(pieces[a.index], a.index, middle)) > 0) near = middle;
        else far = middle;
      }
      return spot(pieces[a.index], a.index, near);
    };
    const lengthOf = (first, final) => {
      let sum = 0;
      for (let i = first; i < final; i++) {
        const [a, b] = [samples[wrap(i)], samples[wrap(i + 1)]];
        sum += Math.hypot(b.x - a.x, b.y - a.y);
      }
      return sum;
    };
    const isLineEnd = (i) => !closed && (i === 0 || i === last);

    for (const [first, final] of runs) {
      const stops = [
        [first, -1],
        [final, 1],
      ].map(([i, step]) => {
        if (isLineEnd(i)) return { place: samples[i], trimmed: false };
        let place = border(i, step);
        const { width } = measure(place);
        if (roundEnds) {
          let j = i;
          const reach = () => measure(samples[wrap(j)]);
          while (Math.abs(j - i) * SAMPLE < width * 0.6 && reach().distance < width * 0.5) {
            if (wrap(j) === wrap(step > 0 ? first : final)) break;
            j -= step;
          }
          if (j !== i) place = samples[wrap(j)];
        }
        // Inside a tiny rounded corner a line has no clear direction and would end askew: it ends
        // where the straight part begins.
        const tiny = pieces[place.index];
        const [a, b] = [tiny.at(0), tiny.at(1)];
        if (pieces.length > 1 && Math.hypot(b[0] - a[0], b[1] - a[1]) < width * 0.3) {
          const index = place.index - step;
          if (closed || pieces[index]) {
            const inward = (index + pieces.length) % pieces.length;
            place = spot(pieces[inward], inward, step > 0 ? 1 : 0);
          }
        }
        // Just around a square corner a flat end leaves a notch in the line before it: the line ends at
        // the corner then. A pointed corner keeps its tip.
        const next = place.index - step;
        if (!roundEnds && pieces.length > 1 && (closed || pieces[next])) {
          const inward = (next + pieces.length) % pieces.length;
          const turn = spot(pieces[place.index], place.index, step > 0 ? 0 : 1);
          const before = spot(pieces[inward], inward, step > 0 ? 1 : 0);
          const along = turn.normal[0] * before.normal[0] + turn.normal[1] * before.normal[1];
          const left = Math.hypot(place.x - turn.x, place.y - turn.y);
          if (Math.abs(along) < 0.3 && left < measure(before).width / 2) place = before;
        }
        return { place, trimmed: true };
      });
      const [begin, end] = stops;
      // A stub as short as it is wide says nothing.
      if (lengthOf(first, final) < weight * (room.across ? 1.9 : 1.5)) continue;
      out += write(pieces, begin.place, end.place);
      for (const { place, trimmed } of stops) {
        if (trimmed) ends.push(measure(place));
      }
    }
  });
  return { data: out, whole, ends: ends.map(({ x, y, width }) => ({ x, y, r: width / 2 })) };
}

/** Path data from one place of a contour to another, over its first point if need be. */
function write(pieces, from, to) {
  let out = `M${pieces[from.index].at(from.t).map(round).join(' ')}`;
  if (from.index === to.index && from.t <= to.t) return out + pieces[from.index].part(from.t, to.t);
  let index = from.index;
  let t = from.t;
  for (let guard = 0; guard <= pieces.length; guard++) {
    if (t < 1) out += pieces[index].part(t, 1);
    index = (index + 1) % pieces.length;
    t = 0;
    if (index === to.index) return to.t > 0 ? out + pieces[index].part(0, to.t) : out;
  }
  return out;
}
