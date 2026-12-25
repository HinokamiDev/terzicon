// How heavy the line of each icon can get before the white inside it closes: node tools/measure-limits.js
// Writes packages/draw/limits.js. With --check it only says which recorded limits no longer hold.
// Nobody has to guess this number for a new icon.
import fs from 'node:fs';
import os from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { BASE_BRAND, HEAVIEST, completeBrand } from '../packages/draw/brand.js';
import { LIMITS } from '../packages/draw/limits.js';
import { loadIcons } from '../packages/draw/load.js';
import { render } from '../packages/draw/render.js';
import { loadFlattener } from '../packages/terzicon/src/flatten/load-skia.js';
import { STEPS, distanceTo, fillGrid, piecesOf } from '../packages/terzicon/test/grid.js';

const FILE = new URL('../packages/draw/limits.js', import.meta.url);
const USUAL = 2; // the weight that icons are drawn and looked at with
const SLIT = 1; // white narrower than one pixel at 24 closes
const ALLOWED = 1.5; // square units of slits more than at the usual weight, such as the tip of an angle
const HEAVIER = [2.25, 2.45, 2.65, 2.85, HEAVIEST];

const base = completeBrand(BASE_BRAND);
const STYLES = [
  { ...base, radius: 0, sharp: true, roundCaps: false },
  { ...base, radius: 0.6, roundCaps: false },
  { ...base, radius: 3.6, roundCaps: true },
];

/** Area of the white that is too narrow to stay open. @param {Uint8Array} grid */
function slitArea(grid) {
  const reach = (SLIT / 2) * STEPS;
  const toInk = distanceTo(grid, 1);
  const toOpen = distanceTo(
    grid.map((_, i) => (toInk[i] > reach ? 1 : 0)),
    1,
  );
  let cells = 0;
  grid.forEach((ink, i) => {
    if (!ink && toOpen[i] > reach + 1) cells++;
  });
  return cells / STEPS ** 2;
}

async function measure(names) {
  const [library, { flatten }] = await Promise.all([loadIcons(), loadFlattener()]);
  const look = (name, style, weight) => {
    // Exactly this weight, whatever the recorded limit is.
    const svg = render(library, name, { ...style, weight }, { exactWeight: true });
    const paths = flatten(svg).map(([, data]) => data);
    const grid = fillGrid([paths.join('')]);
    // Two parts that touch in a heavy line, such as a lens and its camera, are one part less.
    return {
      slits: slitArea(grid),
      pieces: piecesOf(grid).filter(({ area }) => area > 0.4).length,
    };
  };
  return names.map((name) => {
    const usual = STYLES.map((style) => look(name, style, USUAL));
    const isOpen = (weight) =>
      STYLES.every((style, i) => {
        const { slits, pieces } = look(name, style, weight);
        return slits - usual[i].slits <= ALLOWED && pieces >= usual[i].pieces;
      });
    // Upward in small steps: a slit that has closed for good is not white any more and looks fine.
    let open = USUAL;
    for (const weight of HEAVIER) {
      if (!isOpen(weight)) {
        const between = +((open + weight) / 2).toFixed(2);
        return [name, isOpen(between) ? between : open];
      }
      open = weight;
    }
    return [name, HEAVIEST];
  });
}

if (isMainThread) {
  const checkOnly = process.argv.includes('--check');
  const { names } = await loadIcons();
  const count = Math.max(1, os.availableParallelism() - 2);
  const parts = await Promise.all(
    Array.from({ length: count }, (_, part) => {
      const share = names.filter((_, i) => i % count === part);
      return new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: share });
        worker.on('message', resolve);
        worker.on('error', reject);
      });
    }),
  );
  const results = new Map(parts.flat());
  if (checkOnly) {
    const closing = names.filter((name) => (LIMITS[name] ?? HEAVIEST) > results.get(name));
    if (closing.length) {
      console.log(`Closing up in heavy brands: ${closing.join(', ')}`);
      console.log('Measure them again: node tools/measure-limits.js');
      process.exitCode = 1;
    } else console.log(`${names.length} icons stay open at their heaviest line`);
  } else {
    const lines = names
      .filter((name) => results.get(name) < HEAVIEST)
      .sort()
      .map((name) => `  ${/^[a-z]+$/.test(name) ? name : `'${name}'`}: ${results.get(name)},`);
    fs.writeFileSync(
      FILE,
      `// Heaviest line at which an icon stays open. Written by tools/measure-limits.js, not by hand.\n\n/** @type {Record<string, number>} */\nexport const LIMITS = {\n${lines.join('\n')}\n};\n`,
    );
    console.log(`${lines.length} of ${names.length} icons need a lighter line in heavy brands`);
  }
} else {
  parentPort.postMessage(await measure(workerData));
}
