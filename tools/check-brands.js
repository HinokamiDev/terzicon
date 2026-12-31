// Draws random icons for random brands and compares the flat paths with the drawing they came from,
// pixel by pixel: node tools/check-brands.js [seconds] [seed]
// The brands of brands.js are only a few points; a real site lands somewhere between them.
import os from 'node:os';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import sharp from 'sharp';
import { BASE_BRAND, HEAVIEST, completeBrand } from '../packages/draw/brand.js';
import { FACE_SIGNS, SIGNS, suits } from '../packages/draw/combine.js';
import { loadIcons } from '../packages/draw/load.js';
import { render } from '../packages/draw/render.js';
import { loadFlattener } from '../packages/terzicon/src/flatten/load-skia.js';

const ZOOM = 4;
const ALLOWED = 0.35; // square units that differ clearly
/**
 * The program that draws the original here fills the corner of a line that ends just behind it, and
 * browsers do not. So a few small differences are no fault. A large one is.
 */
const CLEARLY_BROKEN = 3;
const MOST_SMALL_ONES = 1 / 4000;
const INK = '#111111';
const ACCENT = '#222222';

/** The same seed gives the same icons again. */
function createRandom(seed) {
  let state = (seed * 7919 + 1) % 2147483647;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

async function compare(seconds, seed) {
  sharp.concurrency(1);
  const [library, { flatten }] = await Promise.all([loadIcons(), loadFlattener()]);
  const base = completeBrand(BASE_BRAND);
  const random = createRandom(seed);
  const oneOf = (list) => list[Math.floor(random() * list.length)];
  const inkOf = (svg) =>
    sharp(Buffer.from(svg), { density: 72 * ZOOM })
      .extractChannel(3)
      .raw()
      .toBuffer();
  /** An icon with a sign that suits it, such as "umbrella+off". */
  const combined = () => {
    for (;;) {
      const name = oneOf(library.names);
      const { mark, stands, variants, options } = library.get(name);
      if (mark || stands || variants || options.logo) continue;
      const signs = SIGNS.filter((sign) => suits(name, sign)).map((sign) => `${name}+${sign}`);
      const inside = FACE_SIGNS.filter((sign) => suits(name, sign, true));
      const all = [...signs, ...inside.map((sign) => `${name}+${sign}+inside`)];
      if (all.length) return oneOf(all);
    }
  };
  const result = { drawn: 0, broken: [], small: [] };
  const end = Date.now() + seconds * 1000;
  while (Date.now() < end) {
    const name = random() < 0.35 ? combined() : oneOf(library.names);
    const radius = random() < 0.25 ? 0 : +(random() * 3.6).toFixed(2);
    const brand = {
      ...base,
      ink: INK,
      accent: ACCENT,
      radius,
      sharp: !radius,
      roundCaps: random() < 0.5,
      contrast: random() < 0.2 ? 0.7 : undefined,
      weight: +(1.2 + random() * (HEAVIEST - 1.2)).toFixed(2),
    };
    const place = random() < 0.3 ? { textWeight: oneOf([300, 400, 500, 600, 700]) } : {};
    const options = {
      state: oneOf([...library.statesOf(name), 'two-tone']),
      size: oneOf([48, 24, 20, 16]),
      ...place,
    };
    const { weight, roundCaps, contrast } = brand;
    const label = JSON.stringify({ name, radius, weight, roundCaps, contrast, ...options });
    result.drawn++;
    try {
      const svg = render(library, name, brand, options);
      const paths = flatten(svg).map(([color, data]) => `<path fill="${color}" d="${data}"/>`);
      const flat = `${svg.match(/^<svg[^>]*>/)[0]}${paths.join('')}</svg>`;
      const [before, after] = await Promise.all([inkOf(svg), inkOf(flat)]);
      let different = 0;
      before.forEach((value, i) => {
        const gap = Math.abs(value - after[i]);
        if (gap > 100) different += gap / 255;
      });
      const area = different / ZOOM ** 2;
      if (area > CLEARLY_BROKEN) result.broken.push(`${area.toFixed(2)} ${label}`);
      else if (area > ALLOWED) result.small.push(`${area.toFixed(2)} ${label}`);
    } catch (error) {
      result.broken.push(`${error.message} ${label}`);
    }
  }
  return result;
}

if (isMainThread) {
  const [seconds = 15, seed = Math.floor(Math.random() * 1e5)] = process.argv.slice(2).map(Number);
  const count = Math.max(1, Math.min(8, os.availableParallelism() - 2));
  const results = await Promise.all(
    Array.from(
      { length: count },
      (_, i) =>
        new Promise((resolve, reject) => {
          const worker = new Worker(new URL(import.meta.url), {
            workerData: [seconds, seed + i * 101],
          });
          worker.on('message', resolve);
          worker.on('error', reject);
        }),
    ),
  );
  const broken = results.flatMap((one) => one.broken);
  const small = results.flatMap((one) => one.small);
  const drawn = results.reduce((sum, one) => sum + one.drawn, 0);
  const tooMany = small.length > Math.max(3, drawn * MOST_SMALL_ONES);
  if (broken.length) console.log(broken.slice(0, 20).join('\n'));
  if (tooMany) console.log(small.slice(0, 20).join('\n'));
  console.log(
    `${drawn} drawings in random brands, ${broken.length} broken, ${small.length} differ a little (seed ${seed})`,
  );
  process.exitCode = broken.length || tooMany ? 1 : 0;
} else {
  parentPort.postMessage(await compare(...workerData));
}
