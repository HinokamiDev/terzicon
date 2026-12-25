// How much a path covers, counted strip by strip without Skia. It cannot fail the way Skia does: it
// tells whether a result of Skia is the shape that went in.

const ROWS = 6; // at least, for each unit of the 24 unit grid
const BENDS = 24; // straight pieces for each curve

/** Straight edges of all contours as x1, y1, x2, y2 in one row; each contour is closed. */
function edgesOf(commands, verbs) {
  const edges = [];
  let [x, y, startX, startY] = [0, 0, 0, 0];
  const lineTo = (toX, toY) => {
    if (y !== toY) edges.push(x, y, toX, toY);
    [x, y] = [toX, toY];
  };
  const curve = (pointAt) => {
    for (let i = 1; i <= BENDS; i++) lineTo(...pointAt(i / BENDS));
  };
  for (const [verb, ...n] of commands) {
    const [fromX, fromY] = [x, y];
    if (verb === verbs.MOVE) {
      lineTo(startX, startY);
      [x, y, startX, startY] = [n[0], n[1], n[0], n[1]];
    } else if (verb === verbs.LINE) lineTo(n[0], n[1]);
    else if (verb === verbs.CLOSE) lineTo(startX, startY);
    else if (verb === verbs.CUBIC) {
      curve((t) => {
        const s = 1 - t;
        const [a, b, c, d] = [s * s * s, 3 * s * s * t, 3 * s * t * t, t * t * t];
        return [
          a * fromX + b * n[0] + c * n[2] + d * n[4],
          a * fromY + b * n[1] + c * n[3] + d * n[5],
        ];
      });
    } else {
      const weight = verb === verbs.CONIC ? n[4] : 1;
      curve((t) => {
        const s = 1 - t;
        const [a, b, c] = [s * s, 2 * s * t * weight, t * t];
        const sum = a + b + c;
        return [(a * fromX + b * n[0] + c * n[2]) / sum, (a * fromY + b * n[1] + c * n[3]) / sum];
      });
    }
  }
  lineTo(startX, startY);
  return edges;
}

/**
 * Between two neighboring corners every edge is straight, so the middle of such a strip gives its exact
 * width. Only where edges cross inside a strip a trace is lost; extra strips keep that small.
 * @param {number[][]} commands  from toCmds
 * @param {object} verbs
 * @param {number} scale  units of the path for one unit of the grid
 * @param {boolean} evenOdd
 */
export function fillArea(commands, verbs, scale, evenOdd) {
  const edges = edgesOf(commands, verbs); // x1, y1, x2, y2, x1, y1, …
  if (!edges.length) return 0;
  const corners = [];
  for (let i = 1; i < edges.length; i += 2) corners.push(edges[i]);
  const top = corners.reduce((a, b) => Math.min(a, b));
  const bottom = corners.reduce((a, b) => Math.max(a, b));
  for (let y = top; y < bottom; y += scale / ROWS) corners.push(y);
  const levels = Float64Array.from(corners).sort();
  let count = 0;
  for (const y of levels) if (!count || y !== levels[count - 1]) levels[count++] = y;
  const levelOf = new Map();
  for (let i = 0; i < count; i++) levelOf.set(levels[i], i);

  // A crossing is one number: its place in 1/1024 units, and in the last bit where the edge goes.
  const strips = Array.from({ length: count - 1 }, () => []);
  for (let e = 0; e < edges.length; e += 4) {
    const [x1, y1, x2, y2] = [edges[e], edges[e + 1], edges[e + 2], edges[e + 3]];
    const down = y2 > y1 ? 1 : 0;
    const slope = (x2 - x1) / (y2 - y1);
    const last = levelOf.get(down ? y2 : y1);
    for (let i = levelOf.get(down ? y1 : y2); i < last; i++) {
      const x = x1 + ((levels[i] + levels[i + 1]) / 2 - y1) * slope;
      strips[i].push(Math.round(x * 1024) * 2 + down);
    }
  }
  let covered = 0;
  for (let i = 0; i < strips.length; i++) {
    const crossings = strips[i].sort((a, b) => a - b);
    let winding = 0;
    let width = 0;
    for (let k = 0; k + 1 < crossings.length; k++) {
      winding += crossings[k] & 1 ? 1 : -1;
      if (evenOdd ? winding & 1 : winding) width += crossings[k + 1] - crossings[k];
    }
    covered += width * (levels[i + 1] - levels[i]);
  }
  return covered / 2048;
}
