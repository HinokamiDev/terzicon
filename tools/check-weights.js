// Next to bolder text an icon must never get thinner: node tools/check-weights.js [icon ...]
// Compares the inked area of every icon at every font weight, in the brands of brands.js. The light
// tint inside a body is not ink: it shrinks when the line around it grows.
import { drawSet } from '../packages/terzicon/src/set/draw-set.js';
import { loadFlattener } from '../packages/terzicon/src/flatten/load-skia.js';
import { brands } from './brands.js';
import { loadCatalog } from './catalog.js';

const TOLERANCE = 0.05; // square units; rounding in the paths

const { icons } = await loadCatalog();
const wanted = process.argv.slice(2);
const names = icons
  .map(({ name }) => name)
  .filter((name) => !wanted.length || wanted.includes(name));
const { areaOf } = await loadFlattener();
let compared = 0;
const problems = [];

for (const [brandName, brand] of Object.entries(brands)) {
  const drawings = await drawSet(brand, names);
  for (const name of names) {
    const areas = Object.entries(drawings[name].default.text).map(([weight, paths]) => [
      weight,
      paths
        .filter(([color]) => color !== brand.tint)
        .reduce((sum, [, data]) => sum + areaOf(data), 0),
    ]);
    areas.slice(1).forEach(([weight, area], i) => {
      const [lighter, before] = areas[i];
      compared++;
      if (area < before - TOLERANCE) {
        problems.push(
          `${name} in ${brandName}: ${before.toFixed(2)} at ${lighter}, ${area.toFixed(2)} at ${weight}`,
        );
      }
    });
  }
}
console.log(problems.slice(0, 30).join('\n'));
console.log(`${compared} comparisons, ${problems.length} icons get thinner`);
process.exitCode = problems.length ? 1 : 0;
