// One thread of draw-set.js. Gets lists of names, answers with their drawings, stops on null.
import { parentPort, workerData } from 'node:worker_threads';
import { loadIcons } from '../../../draw/load.js';
import { render } from '../../../draw/render.js';
import { loadFlattener } from '../flatten/load-skia.js';
import { DISPLAY, SECOND, SIZES } from './draw-set.js';

const { brand } = workerData;
const library = await loadIcons();
const { flatten } = await loadFlattener();
const twoColors = { ...brand, accent: SECOND, secondary: undefined, tint: undefined };
const fontWeights = Object.keys(brand.typeface.stems);

/** Null for an icon of one piece: it stays in one color. */
function drawTwoTone(name, hasSign) {
  const drawings = [DISPLAY, ...SIZES].map((size) => [
    size,
    flatten(render(library, name, twoColors, { size, state: 'two-tone' }), { hasSign }),
  ]);
  return drawings.every(([, paths]) => paths.length > 1) ? Object.fromEntries(drawings) : null;
}

function drawIcon(name) {
  const hasSign = !!library.shapesOf(name, brand).sign;
  const draw = (options) => flatten(render(library, name, brand, options), { hasSign });
  const states = library.statesOf(name).map((state) => [
    state,
    {
      sizes: Object.fromEntries(SIZES.map((size) => [size, draw({ size, state })])),
      display: draw({ size: DISPLAY, state }),
      text: Object.fromEntries(
        fontWeights.map((textWeight) => [textWeight, draw({ textWeight: +textWeight, state })]),
      ),
    },
  ]);
  return { ...Object.fromEntries(states), twoTone: drawTwoTone(name, hasSign) };
}

parentPort.on('message', (names) => {
  if (!names) {
    parentPort.close();
    return;
  }
  parentPort.postMessage(Object.fromEntries(names.map((name) => [name, drawIcon(name)])));
});
parentPort.postMessage('ready');
