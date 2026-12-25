// The files of `terzicon get … --format react-native`, drawn with stand-ins for react-native and
// react-native-svg that write plain SVG. Needs the base set: npm run build
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { brands } from '../../../tools/brands.js';
import { loadCatalog } from '../../../tools/catalog.js';
import { readDrawings } from '../../terzicon/src/cli/platforms.js';
import { readSet } from '../../terzicon/src/cli/read-set.js';
import { buildSet } from '../../terzicon/src/set/build-set.js';
import { reactNativeFiles } from '../index.js';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const folder = fs.mkdtempSync(path.join(ROOT, 'node_modules', '.react-native-test-'));
after(() => fs.rmSync(folder, { recursive: true, force: true }));
const write = (file, content) => {
  fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
  fs.writeFileSync(path.join(folder, file), content);
};

const { library: _library, ...catalog } = await loadCatalog();
const brandSet = path.join(folder, 'set');
fs.mkdirSync(brandSet);
const sectors = ['fashion'];
await buildSet({ ...catalog, brand: brands.pebble, name: 'pebble', sectors, folder: brandSet });
const set = readSet(brandSet);
const NAMES = ['cart', 'star', 'price', 'chevron-right'];
const icons = NAMES.map((name) => set.icons.find((icon) => icon.name === name));
const files = reactNativeFiles({ set, icons, drawingsOf: readDrawings(brandSet, icons) });
for (const [file, content] of files) write(`icons/${file}`, content);

write(
  'stand-ins/react-native.js',
  `export const I18nManager = { isRTL: false };
export const useWindowDimensions = () => ({ fontScale: 1.5 });`,
);
write(
  'stand-ins/react-native-svg.js',
  `import { createElement } from 'react';
const native = ({ accessibilityLabel, accessible, accessibilityRole, accessibilityElementsHidden, importantForAccessibility, ...props }) =>
  ({ ...props, 'data-label': accessibilityLabel, 'data-hidden': accessibilityElementsHidden });
export default (props) => createElement('svg', native(props));
export const G = 'g';
export const Path = 'path';`,
);
write(
  'all.js',
  `${icons.map(({ component }) => `export * from './icons/${component}';`).join('\n')}
export { TerziconColors } from './icons/runtime';`,
);
await build({
  entryPoints: [path.join(folder, 'all.js')],
  outfile: path.join(folder, 'bundle.mjs'),
  bundle: true,
  format: 'esm',
  external: ['react'],
  alias: Object.fromEntries(
    ['react-native', 'react-native-svg'].map((name) => [
      name,
      path.join(folder, `stand-ins/${name}.js`),
    ]),
  ),
});
const all = await import(pathToFileURL(path.join(folder, 'bundle.mjs')).href);
const markup = (component, props) => renderToStaticMarkup(createElement(component, props));
const shapes = (svg) =>
  [...svg.matchAll(/<path[^>]*>/g)].map(([path]) =>
    ['d', 'fill'].map((key) => path.match(new RegExp(` ${key}="([^"]+)"`))[1]).join(' '),
  );
const file = (name) => fs.readFileSync(path.join(brandSet, 'svg', `${name}.svg`), 'utf8');

test('every state and size is the drawing of the SVG file, in its colors', () => {
  const states = { selected: { selected: true }, badge: { badge: true }, half: { half: true } };
  states['selected-badge'] = { selected: true, badge: true };
  let compared = 0;
  for (const { name, component, states: own } of icons) {
    for (const state of ['default', ...own]) {
      for (const size of [24, 20, 16]) {
        const id = [name, state !== 'default' && state, size !== 24 && size].filter(Boolean);
        const drawn = markup(all[component], { size, ...states[state] });
        assert.deepEqual(shapes(drawn), shapes(file(id.join('-'))), id.join('-'));
        compared++;
      }
    }
  }
  assert.ok(compared > 25);
});

test('next to text the icon follows the font size, its scale and the weight', () => {
  const side = (props) => Number(markup(all.Cart, props).match(/width="([\d.]+)"/)[1]);
  assert.equal(side({ fontSize: 20 }).toFixed(3), (20 * set.text.em * 1.5).toFixed(3));
  assert.equal(
    side({ fontSize: 20, allowFontScaling: false }).toFixed(3),
    (20 * set.text.em).toFixed(3),
  );
  const drawing = (weight) => shapes(markup(all.Cart, { fontSize: 20, weight }))[0];
  assert.notEqual(drawing(400), drawing('700'));
});

test('colors come from the icon, from TerziconColors or from the brand', () => {
  assert.match(markup(all.Cart, { color: '#FFFFFF' }), /fill="#FFFFFF"/);
  const cart = createElement(all.Cart, { badge: true });
  const inside = markup(all.TerziconColors, { color: '#EEEEEE', tint: '#222222', children: cart });
  for (const color of ['#EEEEEE', '#222222', '#D2502B']) assert.ok(inside.includes(color), color);
});

test('a label is read aloud; only icons with a direction turn around', () => {
  assert.match(markup(all.Cart, { label: 'My cart' }), /data-label="My cart"/);
  assert.match(markup(all.Cart, {}), /data-hidden="true"/);
  assert.match(markup(all.ChevronRight, { rtl: true }), /<g transform="matrix\(-1/);
  assert.doesNotMatch(markup(all.Cart, { rtl: true }), /<g/);
});

test('types compile and catch mistakes', () => {
  write('icons/react-native-svg.d.ts', 'export interface SvgProps { testID?: string }');
  write(
    'use.tsx',
    `import { Cart } from './icons/Cart';
import { TerziconColors } from './icons/runtime';
export const a = <TerziconColors tint="#222"><Cart size={20} badge label="My cart" /></TerziconColors>;
export const b = <Cart fontSize={18} weight="600" testID="cart" />;
// @ts-expect-error a size is a number here
export const c = <Cart size="1em" />;
`,
  );
  write(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        noEmit: true,
        strict: true,
        jsx: 'react-jsx',
        module: 'esnext',
        moduleResolution: 'bundler',
        paths: { 'react-native-svg': ['./icons/react-native-svg.d.ts'] },
      },
      files: ['use.tsx'],
    }),
  );
  const tsc = path.join(ROOT, 'node_modules/typescript/bin/tsc');
  const result = spawnSync(process.execPath, [tsc, '-p', folder], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stdout);
});
