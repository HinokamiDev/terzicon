// What each setting really does to the picture of one icon, found by painting it and looking. A dense
// icon stops getting heavier long before the slider ends, a selected one has no line, and text decides
// the line beside it. A setting that changes nothing is not shown, and a slider ends with its effect.
import { adjust, drawExactly, settingsOf } from './look.js';

const SIDE = 120;
const SEEN = 5; // pixels; fewer than this nobody notices
const WORTH = 24; // from one end of a slider to the other
const SLIDERS = {
  corner: { from: 0, to: 3.6, step: 0.3 },
  weight: { from: 1.2, to: 2.9, step: 0.1 },
};

const canvas = document.createElement('canvas');
[canvas.width, canvas.height] = [SIDE, SIDE];
const context = canvas.getContext('2d', { willReadFrequently: true });

async function paint(svg) {
  const image = new Image();
  image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  await image.decode();
  context.clearRect(0, 0, SIDE, SIDE);
  context.drawImage(image, 0, 0, SIDE, SIDE);
  return context.getImageData(0, 0, SIDE, SIDE).data;
}

function isDifferent(a, b, least = SEEN) {
  let count = 0;
  for (let i = 3; i < a.length; i += 4) {
    if (Math.abs(a[i] - b[i]) > 60 && ++count >= least) return true;
  }
  return false;
}

const known = new Map();

/**
 * @returns {Promise<{ corner: [number, number] | null, weight: [number, number] | null,
 *   ink: boolean, accent: boolean }>}
 */
export function effectsOf(brand, name, options) {
  const { ink, accent, corner, weight } = settingsOf(brand);
  const isPlain = ink === accent;
  const key = JSON.stringify([name, options, corner, weight, isPlain, brand.contrast]);
  if (!known.has(key)) known.set(key, find());
  return known.get(key);

  async function find() {
    const draw = (changes) =>
      drawExactly(adjust(brand, changes), name, { ...options, width: SIDE });
    const reach = async ({ from, to, step }, setting) => {
      const values = [];
      for (let value = from; value < to + step / 2; value += step) values.push(+value.toFixed(2));
      values[values.length - 1] = to;
      const pictures = [];
      let last;
      for (const value of values) {
        const svg = draw({ corner, weight, [setting]: value });
        // Most dead ends draw the very same thing. Ids of masks count up, so they do not matter.
        const plain = svg.replace(/c\d+_/g, '');
        pictures.push(last?.plain === plain ? last.picture : await paint(svg));
        last = { plain, picture: pictures.at(-1) };
      }
      const end = pictures.at(-1);
      let at = pictures.length - 1;
      while (at && !isDifferent(pictures[at - 1], end)) at--;
      // In a filled drawing the line only cuts thin gaps, and only when it is heavy: too little to set.
      const first = pictures.findIndex((picture) => isDifferent(picture, pictures[0]));
      const isWorthIt =
        isDifferent(pictures[0], end, WORTH) &&
        first <= values.length / 3 &&
        values[at] - from > (to - from) * 0.3;
      return isWorthIt ? [from, values[at]] : null;
    };
    // Two colors that no brand has, to see which of them is in the picture.
    const [one, two] = ['#010203', '#040506'];
    const colored = draw({ ink: one, accent: isPlain ? one : two });
    return {
      corner: await reach(SLIDERS.corner, 'corner'),
      weight: await reach(SLIDERS.weight, 'weight'),
      ink: colored.includes(one),
      accent: colored.includes(two),
    };
  }
}
