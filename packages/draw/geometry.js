// Path helpers. Every icon sits on a 24 unit grid and keeps its outline between 2 and 22.
//
// A point is [x, y] or [x, y, corner]. `corner` is a number that scales the brand's corner radius
// at that point (0 is always sharp), or { radius } for a radius that is the same for every brand.

/** Three decimals are enough for a 24 unit grid and keep the files small. */
export const round = (n) => +n.toFixed(3);

const isAxisAligned = ([x, y]) => Math.max(Math.abs(x), Math.abs(y)) > 0.96;

// Some brands round only certain corners. `corners` holds a multiplier for each corner in CSS order.
// The vector points from the corner into the shape; on a straight edge the two neighbors are averaged.
function cornerFactor([topLeft, topRight, bottomRight, bottomLeft], x, y) {
  const left = Math.abs(x) < 0.12 ? 0.5 : x > 0 ? 1 : 0;
  const top = Math.abs(y) < 0.12 ? 0.5 : y > 0 ? 1 : 0;
  return (
    top * (left * topLeft + (1 - left) * topRight) +
    (1 - top) * (left * bottomLeft + (1 - left) * bottomRight)
  );
}

function unit(from, to) {
  const vector = [to[0] - from[0], to[1] - from[1]];
  const length = Math.hypot(...vector);
  return { length, vector: vector.map((n) => n / length) };
}

/** Closed outline through `points`, with corners rounded the way the brand rounds them. */
export function path(corners, p, closed = true) {
  // In some brands two corners fall on one spot. An edge without length has no direction.
  const points = corners.filter(([x, y], i) => {
    const [beforeX, beforeY] = corners[i ? i - 1 : closed ? corners.length - 1 : 0];
    return (!i && !closed) || Math.hypot(x - beforeX, y - beforeY) > 1e-6;
  });
  const last = points.length - 1;
  const out = [];
  const moveOrLine = () => (out.length ? 'L' : 'M');

  points.forEach((point, i) => {
    const [x, y, corner = 1] = point;
    if (!closed && (i === 0 || i === last)) {
      out.push(`${i ? 'L' : 'M'}${round(x)} ${round(y)}`);
      return;
    }
    const before = unit(point, points[i === 0 ? last : i - 1]);
    const after = unit(point, points[i === last ? 0 : i + 1]);
    const u = before.vector;
    const v = after.vector;
    const cosine = Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]));
    const halfAngle = Math.tan(Math.acos(cosine) / 2);

    const fixed = typeof corner === 'object' ? corner.radius : 0;
    let radius = fixed || p.radius * corner;
    const rightAngle = isAxisAligned(u) && isAxisAligned(v) && Math.abs(cosine) < 0.3;
    if (p.corners && !fixed && rightAngle) {
      radius *= cornerFactor(p.corners, u[0] + v[0], u[1] + v[1]);
    }
    if (!radius || (p.sharp && !fixed)) {
      out.push(`${moveOrLine()}${round(x)} ${round(y)}`);
      return;
    }
    // The arc may use at most half of each edge, or all of it when the edge ends an open line.
    const reach = Math.min(
      radius / halfAngle,
      before.length * (closed || i > 1 ? 0.5 : 1),
      after.length * (closed || i < last - 1 ? 0.5 : 1),
    );
    const r = round(reach * halfAngle);
    const sweep = u[0] * v[1] - u[1] * v[0] < 0 ? 1 : 0;
    out.push(
      `${moveOrLine()}${round(x + u[0] * reach)} ${round(y + u[1] * reach)}`,
      `A${r} ${r} 0 0 ${sweep} ${round(x + v[0] * reach)} ${round(y + v[1] * reach)}`,
    );
  });
  return out.join('') + (closed ? 'z' : '');
}

/** Open line through `points`. */
export const line = (points, p) => path(points, p, false);

/** Corner points of a rectangle, for `path`. */
export const rect = (x, y, width, height, corner) => [
  [x, y, corner],
  [x + width, y, corner],
  [x + width, y + height, corner],
  [x, y + height, corner],
];

export function circle(x, y, r) {
  const radius = round(r);
  const start = `${round(x - r)} ${y}`;
  // The second half names the very point where the first began. A way back of the same length may miss
  // it by a hair, and then a thick line gets a nick there.
  return `M${start}a${radius} ${radius} 0 1 0 ${round(2 * r)} 0A${radius} ${radius} 0 1 0 ${start}z`;
}

/** Rotated ellipse, drawn with curves because arcs distort in brands with contrast. */
export function ellipse(rx, ry, degrees, cx = 12, cy = 12) {
  const angle = (degrees * Math.PI) / 180;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const k = 0.5523; // control point distance that makes four curves look like a circle
  const at = (x, y) => `${round(cx + x * cos - y * sin)} ${round(cy + x * sin + y * cos)}`;
  return (
    `M${at(rx, 0)}C${at(rx, ry * k)} ${at(rx * k, ry)} ${at(0, ry)}` +
    `C${at(-rx * k, ry)} ${at(-rx, ry * k)} ${at(-rx, 0)}` +
    `C${at(-rx, -ry * k)} ${at(-rx * k, -ry)} ${at(0, -ry)}` +
    `C${at(rx * k, -ry)} ${at(rx, -ry * k)} ${at(rx, 0)}z`
  );
}

/** Points rotated around a center. */
export function rotatePoints(points, degrees, cx = 12, cy = 12) {
  const cos = Math.cos((degrees * Math.PI) / 180);
  const sin = Math.sin((degrees * Math.PI) / 180);
  return points.map(([x, y, corner]) => [
    round(cx + (x - cx) * cos - (y - cy) * sin),
    round(cy + (x - cx) * sin + (y - cy) * cos),
    corner,
  ]);
}

// The three functions below rewrite path data. They understand absolute M L C Q A H V and z only.
function eachCommand(data, rewrite) {
  return data.replace(/([MLCQAHVZz])([^MLCQAHVZz]*)/g, (_, command, rest) =>
    rewrite(command, (rest.match(/-?\d*\.?\d+/g) || []).map(Number)),
  );
}

const chunks = (numbers, size) =>
  Array.from({ length: numbers.length / size }, (_, i) => numbers.slice(i * size, (i + 1) * size));

/** Path data rotated around the center of the grid. */
export function rotatePath(data, degrees) {
  const cos = Math.cos((degrees * Math.PI) / 180);
  const sin = Math.sin((degrees * Math.PI) / 180);
  const at = (x, y) =>
    `${round(12 + (x - 12) * cos - (y - 12) * sin)} ${round(12 + (x - 12) * sin + (y - 12) * cos)}`;
  return eachCommand(data, (command, n) => {
    if (command !== 'A') {
      return (
        command +
        chunks(n, 2)
          .map(([x, y]) => at(x, y))
          .join(' ')
      );
    }
    return chunks(n, 7)
      .map(([rx, ry, , large, sweep, x, y]) => `A${rx} ${ry} 0 ${large} ${sweep} ${at(x, y)}`)
      .join('');
  });
}

/** Path data mirrored left to right. */
export function mirrorPath(data) {
  return eachCommand(data, (command, n) => {
    if (command === 'V' || command === 'z' || command === 'Z') return command + n.join(' ');
    if (command === 'H') return 'H' + n.map((x) => round(24 - x)).join(' ');
    if (command !== 'A') return command + n.map((v, i) => (i % 2 ? v : round(24 - v))).join(' ');
    return chunks(n, 7)
      .map(
        ([rx, ry, turn, large, sweep, x, y]) =>
          `A${rx} ${ry} ${-turn} ${large} ${1 - sweep} ${round(24 - x)} ${y}`,
      )
      .join('');
  });
}

/** Path data scaled by `scale`, then moved by dx, dy. */
export function movePath(data, dx, dy, scale = 1) {
  return eachCommand(data, (command, n) => {
    if (command === 'H') return 'H' + n.map((x) => round(x * scale + dx)).join(' ');
    if (command === 'V') return 'V' + n.map((y) => round(y * scale + dy)).join(' ');
    if (command !== 'A') {
      return command + n.map((v, i) => round(v * scale + (i % 2 ? dy : dx))).join(' ');
    }
    return chunks(n, 7)
      .map(
        ([rx, ry, turn, large, sweep, x, y]) =>
          `A${round(rx * scale)} ${round(ry * scale)} ${turn} ${large} ${sweep} ${round(x * scale + dx)} ${round(y * scale + dy)}`,
      )
      .join('');
  });
}
