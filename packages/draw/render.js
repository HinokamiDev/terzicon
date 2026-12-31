// Turns the shapes of an icon into SVG.
//
// An icon describes one skeleton and every state comes from it:
//   body           closed outlines: an inner line by default, filled when selected
//   lines          strokes, the same in every state
//   details        strokes inside the body, cut out when the body is filled
//   cutouts        what to cut instead of `details`; it may run past the edge so no hairline is left
//   dots           small filled shapes inside the body, cut out when it is filled
//   holes          outlined shapes inside the body, cut out when it is filled
//   solid          always filled
//   gap            room cut out of the body, for wheels and other parts in front of it
//   fineLines      thinner strokes
//   rings          [x, y, radius, thickness]
//   linesDefault   strokes of the default state only
//   solidSelected  filled shapes of the selected state only
//   selected       replaces any of the above when selected
import { circle, round } from './geometry.js';
import { profileForSize, profileForText } from './brand.js';
import { LIMITS } from './limits.js';
import { closeGaps, createRoom, createSlashRoom, endBefore, fateOf, touches } from './room.js';
import { roomShapes, signs } from './signs.js';
import { splitShape } from './two-tone.js';

const PARAMETERS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, A: 7, Z: 0 };

/** Bounding box of the points of a path. Bulges of arcs are left out, full circles are not. */
function bounds(data) {
  const xs = [];
  const ys = [];
  let command;
  let numbers = [];
  let x = 0;
  let y = 0;
  for (const token of data.match(/[a-zA-Z]|-?\d*\.?\d+/g)) {
    if (/[a-zA-Z]/.test(token)) {
      command = token;
      numbers = [];
      continue;
    }
    numbers.push(+token);
    const kind = command.toUpperCase();
    if (numbers.length < PARAMETERS[kind]) continue;
    const relative = command !== kind;
    if (kind === 'H') x = numbers[0] + (relative ? x : 0);
    else if (kind === 'V') y = numbers[0] + (relative ? y : 0);
    else {
      const [endX, endY] = numbers.slice(-2);
      x = endX + (relative ? x : 0);
      y = endY + (relative ? y : 0);
    }
    if (kind === 'A' && relative && numbers[3] === 1) ys.push(y - numbers[1], y + numbers[1]);
    xs.push(x);
    ys.push(y);
    numbers = [];
    if (kind === 'M') command = relative ? 'l' : 'L';
  }
  const width = Math.max(...xs) - Math.min(...xs);
  const height = Math.max(...ys) - Math.min(...ys);
  return { width, height };
}

/**
 * Divides the vertical coordinates of a path by `k`. Scaling the result back by `k` draws it with an
 * elliptical pen: verticals keep their weight, horizontals become `k` times as thick.
 */
function squeeze(data, k) {
  let command;
  let index = 0;
  return data.replace(/([a-zA-Z])|(-?\d*\.?\d+)/g, (token, letter) => {
    if (letter) {
      command = letter.toUpperCase();
      index = 0;
      return letter;
    }
    const position = index++ % PARAMETERS[command];
    const vertical =
      command === 'V' ||
      (command === 'A' ? position === 1 || position === 6 : command !== 'H' && position % 2);
    return ' ' + (vertical ? round(token / k) : token);
  });
}

// Contrast turns the hole of a small circle, such as a wheel, into a slit. Those keep one thickness.
const isSmallCircle = (data) => {
  const { width, height } = bounds(data);
  return Math.max(width, height) < 7.6 && /a/.test(data);
};
const isNarrow = (data) => {
  const { width, height } = bounds(data);
  return Math.min(width, height) < 8;
};

/** Average of a thick and a thin stroke, for shapes that contrast does not suit. */
const EVEN_STROKE = 0.72;

const MASK_COLORS = ['#000', '#fff'];
const COVER = 'M0 0h24v24H0z';

let documents = 0;

/** Collects masks and draws paths for one icon. Lines stop before `room`, fills are cut by it. */
function createPen(p, ink, room) {
  const id = `c${++documents}`;
  const cap = p.roundCaps ? 'round' : 'butt';
  const join = p.roundCaps ? 'round' : 'miter';
  const { contrast } = p;
  const scale = contrast ? ` transform="scale(1 ${contrast})"` : '';
  const shaped = (data) => (contrast ? squeeze(data, contrast) : data);
  let masks = '';
  let count = 0;

  /** Everything white in `content` stays visible. The mask starts out white. */
  function mask(content) {
    const name = `${id}_${count++}`;
    masks += `<mask id="${name}" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24"><path fill="#fff" d="${COVER}"/>${content}</mask>`;
    return ` mask="url(#${name})"`;
  }

  /** Covers what would be left as a splinter between filled areas and the room. */
  const gaps = (paths, weight) =>
    room
      ? (paths || [])
          .map((data) => closeGaps(data, room, weight, Math.max(0.9, p.weight * 0.55)))
          .join('')
      : '';

  function fill(paths, color = ink, attributes = '') {
    if (!paths?.length) return '';
    const drawing = `<path d="${paths.join('')}" fill="${color}"${attributes}/>`;
    if (!room || MASK_COLORS.includes(color) || !paths.some((data) => touches(data, room)))
      return drawing;
    return `<g${mask(room.cover + gaps(paths, 0))}>${drawing}</g>`;
  }

  function stroke(paths, weight = p.weight, color = ink) {
    if (!paths?.length) return '';
    const small = contrast && paths.every(isSmallCircle);
    if (room && color !== '#000') {
      const options = { weight, contrast, round: p.roundCaps };
      paths = paths.map((data) => {
        const free = endBefore(data, room, options);
        return free.whole ? data : free.data;
      });
      if (!paths.some(Boolean)) return '';
    }
    if (small) {
      return `<path d="${paths.join('')}" fill="none" stroke="${color}" stroke-width="${weight * EVEN_STROKE}"/>`;
    }
    return `<path d="${shaped(paths.join(''))}"${scale} fill="none" stroke="${color}" stroke-width="${weight}" stroke-linecap="${cap}" stroke-linejoin="${join}" stroke-miterlimit="10"/>`;
  }

  /** The body in its default state: a line that stays inside the outline. */
  function innerLine(data, cut, tint, color = ink) {
    const even = contrast && isNarrow(data);
    const outline = even ? `d="${data}"` : `d="${shaped(data)}"${scale}`;
    const width = p.weight * 2 * (even ? EVEN_STROKE : 1);
    const background = tint ? fill([data], tint, cut ? mask(cut) : '') : '';
    const free =
      room &&
      endBefore(data, room, {
        weight: even ? p.weight * EVEN_STROKE : p.weight,
        contrast: even ? 1 : contrast,
        inner: true,
        round: p.roundCaps,
      });
    if (free && !free.whole) {
      const line = even ? `d="${free.data}"` : `d="${shaped(free.data)}"${scale}`;
      const open =
        `<path d="${COVER}" fill="#000"/>` +
        `<path ${line} fill="none" stroke="#fff" stroke-width="${width}" stroke-linejoin="${join}" stroke-miterlimit="10"/>`;
      const caps = p.roundCaps ? free.ends.map(({ x, y, r }) => circle(round(x), round(y), r)) : [];
      const drawn = free.data ? `<path d="${data}" fill="${color}"${mask(open + cut)}/>` : '';
      return (
        background + drawn + (caps.length ? `<path d="${caps.join('')}" fill="${color}"/>` : '')
      );
    }
    const hollow = `<path ${outline} fill="#000" stroke="#fff" stroke-width="${width}" stroke-linejoin="${join}" stroke-miterlimit="10"/>`;
    return `${background}<path d="${data}" fill="${color}"${mask(hollow + cut)}/>`;
  }

  const isCrossed = !!room?.across;
  return { cap, join, mask, fill, gaps, stroke, innerLine, isCrossed, masks: () => masks };
}

const FINE = 0.65;
const isRound = (data) => /^M[-\d. ]+a/.test(data);

function drawSelected(shape, p, pen, detailWeight) {
  const cutLines = shape.details?.length ? shape.cutouts || shape.details : [];
  const cutWeight = Math.max(1.4, detailWeight);
  const cut =
    pen.gaps(shape.holes, 0) +
    pen.gaps(cutLines, cutWeight) +
    pen.fill(shape.gap, '#000') +
    pen.fill(shape.holes, '#000') +
    pen.fill(shape.dots, '#000') +
    pen.stroke(cutLines, cutWeight, '#000');
  return (
    pen.fill(shape.body, undefined, cut ? pen.mask(cut) : '') +
    pen.stroke(shape.lines) +
    pen.stroke(shape.fineLines, Math.max(1, p.weight * FINE)) +
    pen.fill(shape.solid) +
    pen.fill(shape.solidSelected)
  );
}

function drawDefault(shape, p, pen, detailWeight, ink, options) {
  const gap = pen.fill(shape.gap, '#000');
  const tinted = p.tint && options.tintOutline ? pen.fill(options.tintOutline(shape), p.tint) : '';
  const body = (shape.body || []).map((data) => pen.innerLine(data, gap, p.tint)).join('');
  const holes = (shape.holes || [])
    .map((data) =>
      pen.isCrossed
        ? pen.stroke([data], detailWeight)
        : p.text
          ? `<path d="${data}" fill="${ink}"/>`
          : `<path d="${data}" fill="none" stroke="${ink}" stroke-width="${detailWeight}" stroke-linejoin="${pen.join}"/>`,
    )
    .join('');
  const details = shape.details?.length
    ? `<g${pen.mask(`<path d="${COVER}" fill="#000"/>${pen.fill(shape.body, '#fff')}`)}>${pen.stroke(shape.details, detailWeight)}</g>`
    : '';
  // A second brand color goes on round dots only.
  const dots = p.secondary
    ? (shape.dots || [])
        .map((data) => pen.fill([data], isRound(data) && !options.inkDots ? p.secondary : ink))
        .join('')
    : pen.fill(shape.dots);
  return (
    tinted +
    body +
    holes +
    details +
    dots +
    pen.stroke(shape.lines) +
    pen.stroke(shape.fineLines, Math.max(1, p.weight * FINE)) +
    pen.fill(shape.solid) +
    pen.stroke(shape.linesDefault)
  );
}

/** The parts of one color of a drawing with two. `body` cuts off the details that run past it. */
function drawOneTone(shape, body, p, pen, detailWeight, color) {
  const gap = pen.fill(shape.gap, '#000');
  const inside = (content) =>
    body?.length
      ? `<g${pen.mask(`<path d="${COVER}" fill="#000"/>${pen.fill(body, '#fff')}`)}>${content}</g>`
      : content;
  return (
    (shape.body || []).map((data) => pen.innerLine(data, gap, null, color)).join('') +
    (p.text
      ? pen.fill(shape.holes, color)
      : pen.stroke(shape.holes?.length ? shape.holes : null, detailWeight, color)) +
    (shape.details?.length ? inside(pen.stroke(shape.details, detailWeight, color)) : '') +
    pen.fill(shape.dots, color) +
    pen.stroke(shape.lines, p.weight, color) +
    pen.stroke(shape.fineLines, Math.max(1, p.weight * FINE), color) +
    pen.fill(shape.solid, color) +
    pen.stroke(shape.linesDefault, p.weight, color)
  );
}

const SIGN_REACH = 4.3;
const CENTERS = { bottom: [17.6, 17.6], top: [17.6, 6.4], across: [12, 12], 'across-up': [12, 12] };
/** Where a sign goes and how far it reaches. The face of an icon can be smaller than a corner. */
const spotOf = ({ place, face }) =>
  face
    ? { center: face.slice(0, 2), reach: face[2] }
    : { center: CENTERS[place], reach: SIGN_REACH };
/** From edge to edge, so that nothing is left behind the ends of the slash. */
const SLASH = 8.6;

function signLine(p, size) {
  const smallest = p.text ? 0 : size <= 16 ? 1.9 : size <= 20 ? 1.6 : 0;
  const weight = Math.min(Math.max(p.weight, smallest), 2.3);
  return { weight, gap: Math.max(1.6, Math.min(p.weight * 0.85, 1.9)) };
}

function roomFor(mark, { weight, gap }) {
  if (mark.face) return null; // the face of the icon is empty already
  const { center, reach } = spotOf(mark);
  if (mark.place.startsWith('across')) {
    const side = mark.place === 'across' ? 1 : -1;
    return createSlashRoom(SLASH + 3, side, weight / 2 + gap);
  }
  return createRoom(roomShapes(mark.sign, reach, gap, weight), ...center, mark.place === 'top');
}

function drawSlash({ place }, p, pen, ink) {
  const end = round(SLASH - (p.roundCaps ? p.weight * 0.3 : 0));
  const side = place === 'across' ? 1 : -1;
  const ends = `M${round(12 - end)} ${round(12 - end * side)}L${round(12 + end)} ${round(12 + end * side)}`;
  return `<path d="${ends}" fill="none" stroke="${ink}" stroke-width="${p.weight}" stroke-linecap="${pen.cap}"/>`;
}

function drawSign(mark, { weight }, p, pen, ink) {
  if (mark.place.startsWith('across')) return drawSlash(mark, p, pen, ink);
  const { center, reach } = spotOf(mark);
  const inset = (flat) => round(reach - (p.roundCaps ? weight / 2 : weight * flat));
  const shape = signs[mark.sign](p, { square: inset(0), slanted: inset(0.36), tip: inset(0.71) });
  const { cap, join } = pen;
  const place = ` transform="translate(${center.join(' ')})"`;

  const lineWeight = round(shape.solid ? Math.min(weight, 1.7) : weight);
  const lines = (shape.lines || []).map(
    (data) =>
      `<path d="${data}" fill="none" stroke="${ink}" stroke-width="${lineWeight}" stroke-linecap="${cap}" stroke-linejoin="${join}" stroke-miterlimit="10"/>`,
  );
  const solid = (shape.solid || []).map((data) => `<path d="${data}" fill="${ink}"/>`);
  const cutLines = (shape.cutLines || []).map(
    (data) =>
      `<path d="${data}" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="${cap}" stroke-linejoin="${join}"/>`,
  );
  const cutDots = (shape.cutDots || []).map((data) => `<path d="${data}" fill="#000"/>`);
  const cut = shape.cutLines
    ? pen.mask(`<g${place}>${cutLines.join('')}${cutDots.join('')}</g>`)
    : '';
  return `<g${cut}><g${place}>${lines.join('')}${solid.join('')}</g></g>`;
}

/**
 * The heaviest line for an icon, measured by tools/measure-limits.js. A combination has the limit of its
 * base, and never one so heavy that the sign beside it looks thin.
 */
function limitOf(library, name, brand) {
  const { name: drawn, combined, mark } = library.resolve(name, brand);
  if (!combined) return LIMITS[drawn];
  const base = mark.variant
    ? `${mark.base}-${mark.variant}`
    : library.resolve(mark.base, brand).name;
  return Math.min(LIMITS[base] ?? Infinity, 2.45);
}

const NOTIFICATION = 'cx="18.7" cy="5.3"';

/**
 * SVG of one icon.
 *
 * @param {object} library  from createLibrary
 * @param {string} name     "cart" or, for a fixed variant, "cart-wheels"
 * @param {object} brand    from completeBrand
 * @param {object} options
 * @param {number} options.size        size it is drawn for: 24, 20, 16, or 48 and 64 for display
 * @param {string} options.state       default, selected, badge, selected-badge, half or two-tone
 * @param {number} options.textWeight  font weight of the text next to it; replaces `size`
 * @param {number} options.width       width and height attributes
 * @param {boolean} options.exactWeight  keeps the weight of the brand, to measure where an icon closes
 */
export function render(
  library,
  name,
  brand,
  { size = 24, state = 'default', textWeight, width = 24, exactWeight = false } = {},
) {
  const { options } = library.get(name);
  const p = textWeight
    ? profileForText(brand, textWeight, options.maxWeight)
    : profileForSize(brand, size, {
        maxWeight: options.maxWeight,
        limit: exactWeight ? undefined : limitOf(library, name, brand),
      });
  const { shape: base, ...mark } = library.shapesOf(name, p);

  const selected = state === 'selected' || state === 'selected-badge';
  const accent = p.accent || p.ink;
  const ink = selected ? accent : p.ink;
  const shape = selected && base.selected ? { ...base, ...base.selected } : { ...base };
  const line = mark.sign && signLine(p, size);
  const room = mark.sign && roomFor(mark, line);
  const whole = []; // small parts that stay below a slash
  if (room) {
    for (const part of ['solid', 'dots', 'solidSelected']) {
      const fates = new Map(shape[part]?.map((data) => [data, fateOf(data, room)]));
      shape[part] = shape[part]?.filter((data) => fates.get(data) === 'kept');
      const under = [...fates.keys()].filter((data) => fates.get(data) === 'under');
      // In a filled body a dot is a hole, and the slash runs through it.
      if (part === 'dots' && selected && shape.body?.length)
        shape.holes = [...(shape.holes || []), ...under];
      else whole.push(...under);
    }
  }
  const pen = createPen(p, ink, room);
  const detailWeight = p.text
    ? Math.max(0.8, p.weight * (p.contrast ? 0.84 : 0.9))
    : Math.max(1.2, p.weight * (p.contrast ? 0.78 : 0.9));

  const split =
    state === 'two-tone' && splitShape(base, mark, library.resolve(name, brand).options.accent);
  let content;
  if (split) {
    // The ink comes last: where the two meet, the outline stays whole.
    const { main, second } = split;
    content =
      drawOneTone(second, shape.body, p, pen, detailWeight, accent) +
      drawOneTone(main, shape.body, p, pen, detailWeight, ink);
  } else if (selected) content = drawSelected(shape, p, pen, detailWeight);
  else content = drawDefault(shape, p, pen, detailWeight, ink, options);

  if (state === 'half') {
    const rightHalf = pen.mask('<path d="M0 0h12v24H0z" fill="#000"/>');
    const leftHalf = pen.mask('<path d="M12 0h12v24H12z" fill="#000"/>');
    content = `<g${rightHalf}>${content}</g>${pen.fill(shape.body, accent, leftHalf)}`;
  }
  for (const [x, y, radius, thickness] of shape.rings || []) {
    content += `<circle cx="${x}" cy="${y}" r="${round(radius - thickness / 2)}" fill="none" stroke="${ink}" stroke-width="${round(thickness)}"/>`;
  }
  if (whole.length) content += `<path d="${whole.join('')}" fill="${ink}"/>`;
  if (mark.face && selected && shape.body?.length) {
    // On a filled face the sign is a hole.
    content = `<g${pen.mask(drawSign(mark, line, p, pen, '#000'))}>${content}</g>`;
  } else if (mark.sign) content += drawSign(mark, line, p, pen, split?.sign ? accent : ink);
  if (state === 'badge' || state === 'selected-badge') {
    const room = (p.text && options.notificationGap) || 5;
    const gap = pen.mask(`<circle ${NOTIFICATION} r="${room}" fill="#000"/>`);
    content = `<g${gap}>${content}</g><circle ${NOTIFICATION} r="3.3" fill="${accent}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width}" viewBox="0 0 24 24">${pen.masks()}${content}</svg>`;
}
