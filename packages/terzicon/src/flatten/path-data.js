// Reads SVG path data into the command lists that Skia understands, and writes them back.
//
// Skia works with 32 bit floats, so everything inside is 100 times larger than the 24 unit grid.

export const SCALE = 100;

const PARAMETERS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };
const NUMBER = /[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi;

/** Numbers after an arc command. Its two flags may be written without a space: a1 1 0 011 1 */
function readArcNumbers(text) {
  const number = /\s*,?\s*([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)/iy;
  const flag = /\s*,?\s*([01])/y;
  const values = [];
  let position = 0;
  for (;;) {
    const index = values.length % 7;
    const pattern = index === 3 || index === 4 ? flag : number;
    pattern.lastIndex = position;
    const match = pattern.exec(text);
    if (!match) return values;
    values.push(+match[1]);
    position = pattern.lastIndex;
  }
}

/** An elliptical arc as cubic curves, one for each quarter turn. */
function arcToCubics(x0, y0, rx, ry, turn, large, sweep, x, y, verbs) {
  if (!rx || !ry) return [[verbs.LINE, x, y]];
  if (x0 === x && y0 === y) return [];
  rx = Math.abs(rx);
  ry = Math.abs(ry);
  const cos = Math.cos((turn * Math.PI) / 180);
  const sin = Math.sin((turn * Math.PI) / 180);
  const dx = (x0 - x) / 2;
  const dy = (y0 - y) / 2;
  const px = cos * dx + sin * dy;
  const py = cos * dy - sin * dx;
  const stretch = (px * px) / rx / rx + (py * py) / ry / ry;
  if (stretch > 1) {
    rx *= Math.sqrt(stretch);
    ry *= Math.sqrt(stretch);
  }
  const sign = large === sweep ? -1 : 1;
  const below = rx * rx * py * py + ry * ry * px * px;
  const k = sign * Math.sqrt(Math.max(0, (rx * rx * ry * ry - below) / below));
  const cxTurned = (k * rx * py) / ry;
  const cyTurned = (-k * ry * px) / rx;
  const cx = cos * cxTurned - sin * cyTurned + (x0 + x) / 2;
  const cy = sin * cxTurned + cos * cyTurned + (y0 + y) / 2;

  const start = Math.atan2((py - cyTurned) / ry, (px - cxTurned) / rx);
  let sweepAngle = Math.atan2((-py - cyTurned) / ry, (-px - cxTurned) / rx) - start;
  if (sweepAngle < 0 && sweep) sweepAngle += 2 * Math.PI;
  else if (sweepAngle > 0 && !sweep) sweepAngle -= 2 * Math.PI;

  const pieces = Math.ceil(Math.abs(sweepAngle / (Math.PI / 2 + 0.001)));
  const handle = (4 / 3) * Math.tan(sweepAngle / pieces / 4);
  const at = (u, v) => [cx + cos * rx * u - sin * ry * v, cy + sin * rx * u + cos * ry * v];
  return Array.from({ length: pieces }, (_, i) => {
    const from = start + (sweepAngle * i) / pieces;
    const to = start + (sweepAngle * (i + 1)) / pieces;
    const [cosFrom, sinFrom, cosTo, sinTo] = [
      Math.cos(from),
      Math.sin(from),
      Math.cos(to),
      Math.sin(to),
    ];
    return [
      verbs.CUBIC,
      ...at(cosFrom - handle * sinFrom, sinFrom + handle * cosFrom),
      ...at(cosTo + handle * sinTo, sinTo - handle * cosTo),
      ...(i === pieces - 1 ? [x, y] : at(cosTo, sinTo)),
    ];
  });
}

/** Path data to Skia commands, scaled up. */
export function parsePath(data, verbs) {
  const out = [];
  let [x, y, startX, startY] = [0, 0, 0, 0];
  let [handleX, handleY] = [0, 0]; // last control point, for S and T
  let previous = '';

  // An "e" belongs to a number: 5e-17.
  for (const [, letter, rest] of data.matchAll(/([a-df-z])([^a-df-z]*)/gi)) {
    let command = letter.toUpperCase();
    const relative = letter !== command;
    const count = PARAMETERS[command];
    if (count === undefined) throw new Error(`Unknown path command: ${letter}`);
    if (command === 'Z') {
      out.push([verbs.CLOSE]);
      [x, y, previous] = [startX, startY, 'Z'];
      continue;
    }
    const values = command === 'A' ? readArcNumbers(rest) : (rest.match(NUMBER) || []).map(Number);
    for (let i = 0; i < values.length; i += count) {
      const n = values.slice(i, i + count);
      if (n.length < count) throw new Error(`Missing number in path: ${data.slice(0, 60)}`);
      const [ox, oy] = relative ? [x, y] : [0, 0];
      if (command === 'M') {
        [x, y] = [n[0] + ox, n[1] + oy];
        [startX, startY] = [x, y];
        out.push([verbs.MOVE, x, y]);
        previous = 'M';
        command = 'L'; // further pairs after a move are lines
        continue;
      }
      if (previous === 'Z') out.push([verbs.MOVE, x, y]);
      if (command === 'L') {
        [x, y] = [n[0] + ox, n[1] + oy];
        out.push([verbs.LINE, x, y]);
      } else if (command === 'H') {
        x = n[0] + ox;
        out.push([verbs.LINE, x, y]);
      } else if (command === 'V') {
        y = n[0] + oy;
        out.push([verbs.LINE, x, y]);
      } else if (command === 'C' || command === 'S') {
        let curve = n;
        if (command === 'S') {
          const smooth = previous === 'C' || previous === 'S';
          curve = [smooth ? 2 * x - handleX - ox : x - ox, smooth ? 2 * y - handleY - oy : y - oy];
          curve.push(...n);
        }
        [handleX, handleY] = [curve[2] + ox, curve[3] + oy];
        const end = [curve[4] + ox, curve[5] + oy];
        out.push([verbs.CUBIC, curve[0] + ox, curve[1] + oy, handleX, handleY, ...end]);
        [x, y] = end;
      } else if (command === 'Q' || command === 'T') {
        if (command === 'Q') [handleX, handleY] = [n[0] + ox, n[1] + oy];
        else if (previous === 'Q' || previous === 'T')
          [handleX, handleY] = [2 * x - handleX, 2 * y - handleY];
        else [handleX, handleY] = [x, y];
        [x, y] = [n.at(-2) + ox, n.at(-1) + oy];
        out.push([verbs.QUAD, handleX, handleY, x, y]);
      } else {
        const end = [n[5] + ox, n[6] + oy];
        out.push(...arcToCubics(x, y, ...n.slice(0, 5), ...end, verbs));
        [x, y] = end;
      }
      previous = command;
    }
  }
  return out.map((command) => command.map((value, i) => (i ? value * SCALE : value)));
}

function formatNumber(value) {
  const text = (value / SCALE).toFixed(2).replace(/\.?0+$/, '');
  return text === '-0' ? '0' : text;
}

/** Contours to path data with as few characters as possible. */
export function writePath(contours, verbs) {
  const letters = { [verbs.LINE]: 'L', [verbs.QUAD]: 'Q', [verbs.CUBIC]: 'C' };
  return contours
    .map((contour) => {
      const start = `M ${contour.start.map(formatNumber).join(' ')}`;
      const rest = contour.segments.map(
        ([verb, ...values]) => `${letters[verb]} ${values.map(formatNumber).join(' ')}`,
      );
      return [start, ...rest, 'Z'].join(' ');
    })
    .join(' ')
    .replace(/ ([A-Z]) /g, '$1')
    .replace(/^([A-Z]) /, '$1')
    .replace(/ ([A-Z])$/, '$1')
    .replace(/ (-)/g, '$1')
    .replace(/(^|[^\d.])0\./g, '$1.');
}
