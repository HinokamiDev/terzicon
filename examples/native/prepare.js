// Puts the icons into one of the example apps: node examples/native/prepare.js swiftui [brand]
//
// The brand is one of the made-up ones in tools/brands.js, or "base" for the plain set. The app also
// gets sheet.json: the list of icons that compare.js checks against the SVG files.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildSet } from '../../packages/terzicon/src/set/build-set.js';
import { brands } from '../../tools/brands.js';
import { loadCatalog } from '../../tools/catalog.js';
import { ICONS, sheetFor } from './sheet.js';

const ROOT = fileURLToPath(new URL('../../', import.meta.url));
const SETS = path.join(ROOT, 'examples/native/dist');

/** Where each app keeps the generated files. Git ignores these folders. */
const OUT = {
  swiftui: 'examples/swiftui/Shop/Generated',
  android: 'examples/android/app/generated',
  'react-native': 'examples/react-native/icons',
  flutter: 'examples/flutter/lib/generated',
  uitoolkit: 'examples/unity/Assets/Generated',
};

/** The folder where the app finds sheet.json. */
const SHEET = { android: 'assets', uitoolkit: 'Resources' };

export async function buildBrand(brand) {
  if (brand === 'base') return path.join(ROOT, 'packages/terzicon/dist');
  const folder = path.join(SETS, brand);
  if (fs.existsSync(path.join(folder, 'icons.json'))) return folder;
  if (!brands[brand]) {
    throw new Error(`Choose a brand: base, ${Object.keys(brands).join(', ')}`);
  }
  fs.mkdirSync(folder, { recursive: true });
  const { library: _library, ...catalog } = await loadCatalog();
  await buildSet({ ...catalog, brand: brands[brand], name: brand, folder });
  return folder;
}

/** Runs the command that a set brings along. */
function get(folder, args) {
  const main = new URL('../../packages/terzicon/src/cli/main.js', import.meta.url).href;
  const code = `import { main } from '${main}';
process.exitCode = await main(process.argv.slice(2), { folder: process.argv[1] });`;
  const run = ['--input-type=module', '-e', code, folder, 'get', ...args];
  const { status, stderr } = spawnSync(process.execPath, run, { encoding: 'utf8' });
  if (status) throw new Error(stderr);
}

/** One file for each drawing: a folder for each size and each text weight. */
function getSvgFiles(folder, { cells }, out) {
  const drawings = Map.groupBy(cells, ({ state, size, weight }) =>
    [...(size ? ['--size', size] : ['--text', weight]), '--state', state].join(' '),
  );
  for (const [key, group] of drawings) {
    const [kind, value, , state] = key.split(' ');
    const names = [...new Set(group.map(({ name }) => name))];
    const place = path.join(out, kind === '--size' ? value : `text-${value}`);
    const options = state === 'default' ? [] : ['--state', state];
    get(folder, [...names, '--format', 'unity', kind, value, ...options, '--out', place]);
  }
}

if (import.meta.filename === process.argv[1]) {
  const [platform, brand = 'pebble'] = process.argv.slice(2);
  if (!OUT[platform]) throw new Error(`Choose a platform: ${Object.keys(OUT).join(', ')}`);
  // compare.js uses the set that is built here.
  fs.rmSync(path.join(SETS, brand), { recursive: true, force: true });
  const folder = await buildBrand(brand);
  const out = path.join(ROOT, OUT[platform]);
  fs.rmSync(out, { recursive: true, force: true });
  const sheet = sheetFor(folder, brands[brand]);
  get(folder, [...ICONS, '--format', platform, '--out', out]);
  // The Unity example shows both ways: the element above, and SVG files that Unity imports.
  if (platform === 'uitoolkit') getSvgFiles(folder, sheet, path.join(out, 'Resources/Svg'));
  const sheetFile = path.join(out, SHEET[platform] || '', 'sheet.json');
  fs.mkdirSync(path.dirname(sheetFile), { recursive: true });
  fs.writeFileSync(sheetFile, JSON.stringify(sheet) + '\n');
  if (platform === 'android') {
    const color = `<resources><color name="sheet_ink">${sheet.ink}</color></resources>\n`;
    fs.mkdirSync(path.join(out, 'res/values'), { recursive: true });
    fs.writeFileSync(path.join(out, 'res/values/sheet.xml'), color);
  }
  console.log(`${ICONS.length} icons, ${sheet.cells.length} cells, ${brand}: ${OUT[platform]}`);
}
