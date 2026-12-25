// Builds the brandless base set into packages/terzicon/dist: node tools/build.js
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { BASE_BRAND, completeBrand } from '../packages/draw/brand.js';
import { buildSet } from '../packages/terzicon/src/set/build-set.js';
import { checkCatalog } from '../packages/terzicon/src/set/catalog.js';
import { loadCatalog } from './catalog.js';

const DIST = fileURLToPath(new URL('../packages/terzicon/dist/', import.meta.url));

const { library, ...catalog } = await loadCatalog();
const problems = checkCatalog(library);
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
fs.mkdirSync(DIST, { recursive: true });
const started = Date.now();
const { count } = await buildSet({ ...catalog, brand: completeBrand(BASE_BRAND), folder: DIST });
console.log(`${count} icons in ${((Date.now() - started) / 1000).toFixed(1)} s`);
