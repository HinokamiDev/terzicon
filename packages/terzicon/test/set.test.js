// Builds two real sets into a temporary folder and uses them the way a project would.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test, { after } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import zlib from 'node:zlib';
import { build } from 'esbuild';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { brands } from '../../../tools/brands.js';
import { loadCatalog } from '../../../tools/catalog.js';
import { runGet } from '../src/cli/get.js';
import { messages } from '../src/cli/messages.js';
import { readSet } from '../src/cli/read-set.js';
import { buildSet, seeThrough } from '../src/set/build-set.js';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
// Inside the repository, so that React can be found from there.
const folder = fs.mkdtempSync(path.join(ROOT, 'node_modules', '.set-test-'));
after(() => fs.rmSync(folder, { recursive: true, force: true }));

const { library: _library, ...catalog } = await loadCatalog();
const sectors = ['cosmetics'];
await buildSet({ ...catalog, brand: brands.quill, name: 'quill', sectors, folder });
const read = (file) => fs.readFileSync(path.join(folder, file), 'utf8');
const load = (file) => import(pathToFileURL(path.join(folder, file)).href);

const { Cart, Favorite, Notification, Star, IconButton, MapIcon, ...others } =
  await load('react/index.js');
const text = await load('react/text.js');
const html = (component, props) => renderToStaticMarkup(createElement(component, props));
const firstPath = (markup) => markup.match(/ d="([^"]+)/)[1];

test('SVG files are plain filled paths', () => {
  const files = fs.readdirSync(path.join(folder, 'svg'));
  assert.ok(files.length > 1500);
  for (const file of files) {
    const plain =
      /^<svg [^>]*viewBox="0 0 24 24">(<path fill="#[0-9A-F]{6}" d="[MLQCZ\d .-]+"\/>)+<\/svg>\n$/;
    assert.match(read(`svg/${file}`), plain, file);
  }
});

test('a set holds the icons of its sector and knows about the rest', () => {
  const names = JSON.parse(read('icons.json')).icons.map(({ name }) => name);
  for (const name of ['search', 'cart', 'cart-handbag', 'mascara']) assert.ok(names.includes(name));
  for (const name of ['electric-vehicle', 'diaper']) assert.ok(!names.includes(name), name);
  const { elsewhere } = JSON.parse(read('search.json'));
  const car = elsewhere.find(({ name }) => name === 'electric-vehicle');
  assert.deepEqual(car.sectors, ['automotive']);
});

test('React: size picks a drawing, colors come from CSS', () => {
  assert.notEqual(firstPath(html(Cart, { size: 16 })), firstPath(html(Cart, {})));
  assert.equal(firstPath(html(Cart, { size: '1em' })), firstPath(html(Cart, {})));
  assert.match(html(Cart), /var\(--terzicon-ink,currentColor\)/);
  assert.match(html(Favorite, { selected: true }), /var\(--terzicon-accent,#A8195A\)/);
  assert.ok(MapIcon, 'every icon has a second name for places where its own is taken');
  assert.ok(Object.keys(others).length > 500);
});

test('a pale tint looks the same on white and does not fill a white icon on a dark button', () => {
  const parts = (hex) => hex.match(/[0-9a-f]{2}/gi).map((part) => parseInt(part, 16));
  const over = (hex, background) => {
    const [red, green, blue, alpha] = parts(hex);
    return [red, green, blue].map((v) =>
      Math.round((v * alpha + background * (255 - alpha)) / 255),
    );
  };
  const tint = seeThrough('#E3EAF2');
  assert.deepEqual(over(tint, 255), parts('#E3EAF2'));
  assert.ok(Math.max(...over(tint, 20)) < 45);
  assert.equal(seeThrough('#3a3f49'), '#3a3f49');
});

test('React: selected and badge show together', () => {
  for (const icon of [Cart, Favorite, Notification]) {
    const drawings = [{}, { selected: true }, { badge: true }, { selected: true, badge: true }];
    assert.equal(new Set(drawings.map((props) => html(icon, props))).size, 4);
  }
  assert.notEqual(html(Star, { half: true }), html(Star));
});

test('React: a named icon is read aloud, an unnamed one is hidden', () => {
  assert.match(html(Cart, { className: 'x' }), /aria-hidden="true"/);
  for (const component of [Cart, text.Cart]) {
    for (const props of [{ title: 'Bag' }, { 'aria-label': 'Bag' }, { 'aria-labelledby': 'b' }]) {
      const markup = html(component, props);
      assert.match(markup, /role="img"/);
      assert.doesNotMatch(markup, /aria-hidden/);
    }
  }
});

test('React: a button always has a name', () => {
  assert.match(html(IconButton, { icon: Cart }), /^<button type="button" aria-label="Cart">/);
  assert.match(html(IconButton, { icon: Cart, lang: 'tr' }), /aria-label="Sepetim"/);
  const pressed = html(IconButton, { icon: Favorite, label: 'Save', selected: true });
  assert.match(pressed, /aria-label="Save" aria-pressed="true"/);
});

test('React: next to text, every weight has its own drawing', () => {
  const weights = Object.keys(brands.quill.typeface.stems).map(Number);
  const drawings = new Set(weights.map((weight) => html(text.Cart, { weight })));
  assert.equal(drawings.size, weights.length);
  assert.equal(html(text.Cart, { weight: 900 }), html(text.Cart, { weight: 700 }));
  assert.match(html(text.Cart), /width:[\d.]+em;height:[\d.]+em;vertical-align:-[\d.]+em/);
});

test('one icon stays small in a bundle', async () => {
  const { outputFiles } = await build({
    stdin: {
      contents: `import { Cart } from './react/index.js'; console.log(Cart);`,
      resolveDir: folder,
    },
    bundle: true,
    minify: true,
    format: 'esm',
    external: ['react'],
    write: false,
  });
  const size = zlib.gzipSync(outputFiles[0].contents).length;
  assert.ok(size < 3600, `${size} bytes`);
});

test('types compile and catch mistakes', () => {
  const file = path.join(folder, 'use.tsx');
  fs.writeFileSync(
    file,
    `import { Cart, IconButton, type IconProps } from './react/index.js';
import { Cart as TextCart } from './react/text.js';
const props: IconProps = { size: '1em', title: 'Cart' };
export const a = <><Cart {...props} selected badge onClick={() => {}} /><TextCart weight={600} /></>;
export const b = <IconButton icon={Cart} label="My cart" />;
// @ts-expect-error weight belongs to icons next to text
export const c = <Cart weight={600} />;
`,
  );
  const tsc = path.join(ROOT, 'node_modules/typescript/bin/tsc');
  const flags = '--noEmit --strict --jsx react-jsx --module nodenext --moduleResolution nodenext';
  const result = spawnSync(process.execPath, [tsc, ...flags.split(' '), file], {
    encoding: 'utf8',
  });
  assert.equal(result.status, 0, result.stdout);
});

test('get --color changes the ink of a brand and leaves its accent', () => {
  const out = path.join(folder, 'recolored');
  const set = readSet(folder);
  const quiet = { say: messages.en, language: 'en', print() {}, warn() {} };
  const get = (name, options) =>
    runGet({ ...quiet, set, names: [name], options: { color: '#00573F', out, ...options } });
  const { i: ink, a: accent } = JSON.parse(read('icons.json')).colors;
  const fills = (file) => new Set(read(`recolored/${file}`).match(/(?<=fill=")[^"]+/g));

  get('cart');
  get('cart', { size: '16' });
  get('cart', { size: '48' });
  for (const file of ['cart.svg', 'cart-16.svg', 'cart-48.svg']) {
    assert.deepEqual(fills(file), new Set(['#00573F']), file);
  }
  get('cart', { text: '400', overwrite: true });
  assert.deepEqual(fills('cart.svg'), new Set(['#00573F']));
  get('account', { state: 'two-tone' });
  assert.deepEqual(fills('account-two-tone.svg'), new Set(['#00573F', accent]));
  get('favorite', { state: 'selected' });
  assert.ok(!fills('favorite-selected.svg').has(ink));
  assert.ok(fills('favorite-selected.svg').has(accent));
});
