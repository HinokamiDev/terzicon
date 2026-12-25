// Shapes that more than one icon uses.
import { circle, line, movePath, path, rect, round } from './geometry.js';
import { capInset, evenRadius, maxRadius, noRadius } from './profile.js';

export const HEART =
  'M12 21C5.6 16.4 2 12.6 2 8.6A5.3 5.3 0 0 1 12 6.4A5.3 5.3 0 0 1 22 8.6C22 12.6 18.4 16.4 12 21z';

/** Dot of an exclamation mark or an i. Square unless the brand's own type has round dots. */
export const dot = (p, x, y) =>
  p.roundCaps || p.roundDots ? circle(x, y, 1.3) : `M${x - 1.15} ${round(y - 1.15)}h2.3v2.3h-2.3z`;

/** Horizontal line that the object stands on. */
export const ground = (p, from = 2, to = 22, y = 22) =>
  `M${round(from + capInset(p))} ${round(y - p.weight / 2)}H${round(to - capInset(p))}`;

/** Lines of text: [y, from, to]. */
export const textLines = (p, rows) =>
  rows.map(([y, from, to]) => `M${round(from + capInset(p))} ${y}H${round(to - capInset(p))}`);

/** Calls `draw` with `count` angles, evenly spaced, starting at the top. */
export const around = (count, draw) =>
  Array.from({ length: count }, (_, i) => draw((i * 2 * Math.PI) / count - Math.PI / 2));

/** Short line pointing away from the center; as a solid shape it keeps its weight at any angle. */
export function ray(x, y, degrees, from, to, weight) {
  const cos = Math.cos((degrees * Math.PI) / 180);
  const sin = Math.sin((degrees * Math.PI) / 180);
  const half = weight / 2;
  const corners = [
    [from, -half],
    [to, -half],
    [to, half],
    [from, half],
  ];
  return `M${corners.map(([u, v]) => `${round(x + u * cos - v * sin)} ${round(y + u * sin + v * cos)}`).join('L')}z`;
}

/** Five pointed star. */
export const star = (p, x, y, size, corner = 0.25) =>
  path(
    Array.from({ length: 10 }, (_, i) => {
      const angle = -Math.PI / 2 + (i * Math.PI) / 5;
      const r = i % 2 ? size * 0.47 : size;
      return [round(x + r * Math.cos(angle)), round(y + r * Math.sin(angle)), i % 2 ? 0 : corner];
    }),
    p,
  );

/** Four pointed sparkle with curved sides. */
export function sparkle(x, y, r) {
  const near = r * 0.14;
  const far = r * 0.34;
  return (
    `M${x} ${round(y - r)}C${round(x + near)} ${round(y - far)} ${round(x + far)} ${round(y - near)} ${round(x + r)} ${y}` +
    `C${round(x + far)} ${round(y + near)} ${round(x + near)} ${round(y + far)} ${x} ${round(y + r)}` +
    `C${round(x - near)} ${round(y + far)} ${round(x - far)} ${round(y + near)} ${round(x - r)} ${y}` +
    `C${round(x - far)} ${round(y - near)} ${round(x - near)} ${round(y - far)} ${x} ${round(y - r)}z`
  );
}

/** Water drop with its tip at x, y. */
export const drop = (x, y, scale) =>
  movePath('M0 0C0 0 1.7 2.1 1.7 3.4A1.7 1.7 0 0 1 -1.7 3.4C-1.7 2.1 0 0 0 0z', x, y, scale);

export const cloud = (x, y, scale) =>
  `M${round(x - 4.8 * scale)} ${round(y + 7.6 * scale)}` +
  `A${round(5.2 * scale)} ${round(5.2 * scale)} 0 0 1 ${round(x - 5.7 * scale)} ${round(y - 2.7 * scale)}` +
  `A${round(6 * scale)} ${round(6 * scale)} 0 0 1 ${round(x + 5.7 * scale)} ${round(y - 2.7 * scale)}` +
  `A${round(5.2 * scale)} ${round(5.2 * scale)} 0 0 1 ${round(x + 4.8 * scale)} ${round(y + 7.6 * scale)}z`;

/** Map pin with its tip at x, y; 16 by 20 at full scale. The hole is drawn separately. */
export const mapPin = (x, y, scale) =>
  `M${round(x)} ${round(y)}L${round(x - 5.96 * scale)} ${round(y - 6.67 * scale)}` +
  `A${round(8 * scale)} ${round(8 * scale)} 0 1 1 ${round(x + 5.96 * scale)} ${round(y - 6.67 * scale)}z`;

/** Small gear wheel. */
export const cog = (p, x, y, size) =>
  path(
    around(8, (angle) =>
      [
        [-0.3, 0.72],
        [-0.19, 1],
        [0.19, 1],
        [0.3, 0.72],
      ].map(([turn, reach]) => [
        round(x + size * reach * Math.cos(angle + turn)),
        round(y + size * reach * Math.sin(angle + turn)),
      ]),
    ).flat(),
    noRadius(p),
  );

/** Long arrow. `flip` turns the drawing of an arrow that points left into any other direction. */
export function arrow(p, flip) {
  const half = p.weight / 2;
  const tip = 3.2 + half * 1.42;
  const [tail, end] = [flip([tip, 12]), flip([p.roundCaps ? 21 - half : 21, 12])];
  const head = [
    [tip + 6.2, 5.8],
    [tip, 12],
    [tip + 6.2, 18.2],
  ].map(flip);
  return `M${round(end[0])} 12H${round(tail[0])}` + line(head, noRadius(p));
}

/** Open tray under the upload and download arrows. */
export function tray(p) {
  const half = p.weight / 2;
  const top = p.roundCaps ? 15.6 : 15;
  return line(
    [
      [2 + half, top],
      [2 + half, 22 - half],
      [22 - half, 22 - half],
      [22 - half, top],
    ],
    maxRadius(p, 2.2),
  );
}

export const speakerCone = (p) =>
  path(
    [
      [2, 8.4],
      [6.2, 8.4, 0.3],
      [12, 3.8, 0.6],
      [12, 20.2, 0.6],
      [6.2, 15.6, 0.3],
      [2, 15.6],
    ],
    maxRadius(p, 1.8),
  );

const CAR_BODY = [
  [4.4, 0],
  [15.6, 0],
  [17.9, 6.6, 0.2],
  [20, 8.8, 0.5],
  [20, 18],
  [15.2, 18],
  [15.2, 15.4, 0],
  [4.8, 15.4, 0],
  [4.8, 18],
  [0, 18],
  [0, 8.8, 0.5],
  [2.1, 6.6, 0.2],
];

/** Small car from the front as one solid shape, 20 by 18 at full scale. */
export function smallCar(p, x, y, scale, { windshield = 6.4, even = false } = {}) {
  const place = (points) =>
    points.map(([a, b, corner]) => [round(x + a * scale), round(y + b * scale), corner]);
  const soft = even
    ? evenRadius(p, 1.8 * scale)
    : { ...p, radius: Math.min(p.radius, 1.8) * scale };
  // The windshield runs the other way round, which cuts it out of the body.
  const glass = [
    [5.9, 2.4],
    [4.7, windshield],
    [15.3, windshield],
    [14.1, 2.4],
  ];
  return path(place(CAR_BODY), soft) + (windshield ? path(place(glass), noRadius(p)) : '');
}

/** Wheels seen from the side, with the gap they cut out of the body. */
export const wheels = (p, centers, r = 3) => ({
  lines: centers.map(([x, y]) => circle(x, y, round(r - p.weight / 2))),
  gap: centers.map(([x, y]) => circle(x, y, r + 1)),
});

// Charging cable that ends in a plug, shared by the electric car signs.
export function chargingCable(p) {
  const half = p.weight / 2;
  const r = 9 - half;
  const at = (degrees) =>
    `${round(11 + r * Math.cos((degrees * Math.PI) / 180))} ${round(13 + r * Math.sin((degrees * Math.PI) / 180))}`;
  return `M${at(-8)}A${round(r)} ${round(r)} 0 1 1 ${at(-72)}`;
}

export function chargingPlug(p) {
  const x = Math.min(19, 20 - p.weight / 2);
  return [
    path(rect(x - 3, 5.6, 6, 5.4, 0.6), maxRadius(p, 0.9)),
    ...[-1.5, 1.5].map((dx) => `M${round(x + dx - 0.8)} 2.4h1.6v4h-1.6z`),
  ];
}

/** Side view of a plane, used by departures and arrivals. */
export const PLANE = [
  [2, 10.4],
  [3.8, 9.9],
  [6.8, 12.2],
  [11.2, 11],
  [7, 5],
  [9.6, 4.3],
  [16, 9.6],
  [20, 8.6, 1.4],
  [21.6, 10.8, 1.4],
  [20.4, 11.8],
  [6.4, 15.6],
  [5, 15.2],
];

/** Arm length of the plus and minus inside a magnifier: one line of air to the ring. */
export const zoomArm = (p) =>
  8 - p.weight - Math.max(1.1, p.weight * 0.7) - (p.roundCaps ? p.weight / 2 : 0);

/** Scooped line that keeps its even corners. */
export const softLine = (points, p, max) => line(points, evenRadius(p, max));
