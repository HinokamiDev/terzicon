// Small signs in the corner of another icon: "cart" plus "check" is "Added to cart".
//
// The lines of the base icon end before the room of the sign (room.js), and the sign goes on top. Signs are drawn around 0, 0 in a box that reaches 4.2 in every direction.
//   lines   strokes                 cutLines  strokes cut out of the solid part
//   solid   filled shapes           cutDots   dots cut out of the solid part
//
// Three distances keep the outer edge of every sign on the same line, whatever the weight:
//   square  where a straight line end must stop
//   slanted where a diagonal line end must stop
//   tip     where the point of an arrow must stop
import { circle, line, path, rect, round } from './geometry.js';
import { noRadius } from './profile.js';

const pencil = 'M-4.3 4.3L-3.6 1.3L1.7 -4L4 -1.7L-1.3 3.6z';
const heart =
  'M0 4.3L-3.7 .4C-4.8 -.9 -4.6 -2.7 -3.3 -3.6C-2.1 -4.4 -.7 -4 0 -2.8C.7 -4 2.1 -4.4 3.3 -3.6C4.6 -2.7 4.8 -.9 3.7 .4z';

const pointed = (points, p) => line(points, noRadius(p));

export const signs = {
  plus: (p, { square }) => ({ lines: [`M0 ${-square}V${square}M${-square} 0H${square}`] }),

  minus: (p, { square }) => ({ lines: [`M${-square} 0H${square}`] }),

  cross(p, { square }) {
    const reach = square * 0.78;
    return {
      lines: [`M${-reach} ${-reach}L${reach} ${reach}M${reach} ${-reach}L${-reach} ${reach}`],
    };
  },

  check: (p, { slanted, tip }) => ({
    lines: [
      pointed(
        [
          [-slanted, 0.3],
          [-1.2, Math.min(3.1, tip)],
          [slanted, -3.1],
        ],
        p,
      ),
    ],
  }),

  arrow: (p, { square, tip }) => ({
    lines: [
      `M${-square} 0H${round(tip - 0.6)}`,
      pointed(
        [
          [tip - 3.3, -3.3],
          [tip, 0],
          [tip - 3.3, 3.3],
        ],
        p,
      ),
    ],
  }),

  incoming: (p, { square, slanted }) => ({
    lines: [
      `M${slanted} ${-slanted}L${round(0.5 - square)} ${round(square - 0.5)}`,
      pointed(
        [
          [-square, -2],
          [-square, square],
          [2, square],
        ],
        p,
      ),
    ],
  }),

  outgoing: (p, { square, slanted }) => ({
    lines: [
      `M${-slanted} ${slanted}L${round(square - 0.5)} ${round(0.5 - square)}`,
      pointed(
        [
          [-2, -square],
          [square, -square],
          [square, 2],
        ],
        p,
      ),
    ],
  }),

  down: (p, { square, tip }) => ({
    lines: [
      `M0 ${-square}V${round(tip - 0.6)}`,
      pointed(
        [
          [-3.3, tip - 3.3],
          [0, tip],
          [3.3, tip - 3.3],
        ],
        p,
      ),
    ],
  }),

  swap(p, { square, slanted, tip }) {
    const end = round(p.roundCaps ? tip : 4.3 - (4.3 - tip) * 1.83);
    const height = round(Math.min(3.9, slanted));
    const barb = round(height - 1.7);
    return {
      lines: [
        pointed(
          [
            [-square, -1.7],
            [end, -1.7],
            [end - barb, -height],
          ],
          p,
        ),
        pointed(
          [
            [square, 1.7],
            [-end, 1.7],
            [barb - end, height],
          ],
          p,
        ),
      ],
    };
  },

  truck: (p) => ({
    solid: [
      path(
        [
          [-6.6, -4],
          [0.6, -4],
          [0.6, -2.2, 0],
          [2.8, -2.2, 0.4],
          [4.4, 0.4, 0.4],
          [4.4, 3],
          [-6.6, 3],
        ],
        { ...p, corners: null, radius: Math.min(p.radius, 0.9) },
      ),
      circle(-3.6, 2.7, 1.7),
      circle(1.6, 2.7, 1.7),
    ],
  }),

  search: (p, { slanted }) => ({
    lines: [circle(-0.7, -0.7, 2.6), `M1.3 1.3L${slanted} ${slanted}`],
  }),

  clock: () => ({ solid: [circle(0, 0, 4.5)], cutLines: ['M0 -2.5V.4L1.8 1.6'] }),

  alert: () => ({
    solid: [circle(0, 0, 4.5)],
    cutLines: ['M0 -2.5V.6'],
    cutDots: [circle(0, 2.4, 0.8)],
  }),

  lock: (p) => ({
    solid: [
      path(rect(-3.7, -0.7, 7.4, 5.1), {
        ...p,
        corners: null,
        radius: Math.min(p.radius * 0.5, 1.5),
      }),
    ],
    lines: ['M-2 -.6V-2.2A2 2 0 0 1 2 -2.2V-.6'],
  }),

  heart: () => ({ solid: [heart] }),

  pencil: () => ({ solid: [pencil] }),
};

/** The room each sign needs, for createRoom: its outline in simple shapes, `gap` away from the ink. */
export function roomShapes(sign, reach, gap, weight) {
  const full = reach + gap;
  const box = (left, top, corner) => ['box', -(left + gap), -(top + gap), corner];
  const quarter = ['box', 0, 0, 0];
  switch (sign) {
    case 'clock':
    case 'alert':
      return [box(4.5, 4.5, 4.5 + gap)];
    case 'search':
      return [box(3.3 + weight / 2, 3.3 + weight / 2, 2.6 + weight / 2 + gap)];
    case 'pencil':
      return [['capsule', -3, 3, 2.85, -2.85, 1.6 + gap], quarter];
    case 'lock':
      return [box(3.7, 4.2, 3.7 + gap)];
    case 'truck':
      return [box(6.6, 4, 1 + gap)];
    case 'minus':
      return [box(reach, weight / 2, weight / 2 + gap)];
    case 'incoming':
    case 'outgoing':
      return [box(reach, reach, gap + 0.6)];
    default:
      return [box(reach, reach, full)];
  }
}
