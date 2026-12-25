// Closed outlines of a path: their area, which ones are holes, and their direction.
//
// The result must look right with the default "nonzero" fill rule, everywhere from browsers to
// Unity, so holes have to run in the opposite direction of the shape around them.

const cross = (a, b, p, q) => a * q - p * b;

/** Signed area under one segment that starts at x, y. */
function segmentArea([verb, ...n], x, y, verbs) {
  const [endX, endY] = n.slice(-2);
  if (verb === verbs.LINE) return cross(x, y, endX, endY) / 2;
  if (verb === verbs.QUAD) {
    return (
      (2 * cross(x, y, n[0], n[1]) + 2 * cross(n[0], n[1], endX, endY) + cross(x, y, endX, endY)) /
      6
    );
  }
  return (
    (6 * cross(x, y, n[0], n[1]) +
      3 * cross(x, y, n[2], n[3]) +
      cross(x, y, endX, endY) +
      3 * cross(n[0], n[1], n[2], n[3]) +
      3 * cross(n[0], n[1], endX, endY) +
      6 * cross(n[2], n[3], endX, endY)) /
    20
  );
}

/** Points along one segment, close enough to test what lies inside what. */
function samplePoints([verb, ...n], x, y, verbs) {
  const end = n.slice(-2);
  if (verb === verbs.LINE) return [end];
  const steps = 12;
  return Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / steps;
    const u = 1 - t;
    return [x, y].map((from, axis) =>
      verb === verbs.QUAD
        ? u * u * from + 2 * u * t * n[axis] + t * t * end[axis]
        : u ** 3 * from +
          3 * u * u * t * n[axis] +
          3 * u * t * t * n[2 + axis] +
          t ** 3 * end[axis],
    );
  });
}

function contains(polygon, [px, py]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [ax, ay] = polygon[i];
    const [bx, by] = polygon[j];
    if (ay > py !== by > py && px < ((bx - ax) * (py - ay)) / (by - ay) + ax) inside = !inside;
  }
  return inside;
}

/** A few points in the middle of edges. Corners that touch another outline would mislead. */
function probePoints(polygon) {
  const step = Math.max(1, Math.floor(polygon.length / 9));
  return polygon
    .map((point, i) => {
      const next = polygon[(i + 1) % polygon.length];
      return [(point[0] + next[0]) / 2, (point[1] + next[1]) / 2];
    })
    .filter((_, i) => i % step === 0);
}

export function contoursOf(path, verbs) {
  const all = [];
  for (const command of path.toCmds()) {
    if (command[0] === verbs.MOVE) all.push({ start: [command[1], command[2]], segments: [] });
    else if (command[0] !== verbs.CLOSE) all.at(-1).segments.push(command);
  }
  for (const contour of all) {
    let [x, y] = contour.start;
    contour.area = 0;
    contour.polygon = [[x, y]];
    for (const segment of contour.segments) {
      contour.area += segmentArea(segment, x, y, verbs);
      contour.polygon.push(...samplePoints(segment, x, y, verbs));
      [x, y] = segment.slice(-2);
    }
    contour.area += cross(x, y, ...contour.start) / 2;
  }
  const visible = all.filter((c) => c.segments.length && Math.abs(c.area) > 1e-6);
  for (const contour of visible) {
    const points = probePoints(contour.polygon);
    const parents = visible.filter(
      (other) =>
        other !== contour &&
        Math.abs(other.area) > Math.abs(contour.area) &&
        points.filter((point) => contains(other.polygon, point)).length * 2 > points.length,
    );
    contour.isHole = parents.length % 2 === 1;
  }
  return visible;
}

function reverse(contour, verbs) {
  const points = [contour.start, ...contour.segments.map((segment) => segment.slice(-2))];
  const segments = contour.segments
    .map(([verb, ...n], i) => {
      if (verb === verbs.LINE) return [verb, ...points[i]];
      if (verb === verbs.QUAD) return [verb, n[0], n[1], ...points[i]];
      return [verb, n[2], n[3], n[0], n[1], ...points[i]];
    })
    .reverse();
  return { ...contour, start: points.at(-1), segments, area: -contour.area };
}

/** Outer outlines clockwise, holes counterclockwise. */
export const orient = (contours, verbs) =>
  contours.map((c) => (c.area > 0 === c.isHole ? reverse(c, verbs) : c));
