// The data that the components of every framework and other tools share.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { after } from 'node:test';
import { pathToFileURL } from 'node:url';
import { brands } from '../../../tools/brands.js';
import { loadCatalog } from '../../../tools/catalog.js';
import { buildSet, seeThrough } from '../src/set/build-set.js';
import { peers, setExports } from '../src/set/exports.js';
import { readExports } from '../src/set/read-exports.js';

const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-drawings-'));
after(() => fs.rmSync(folder, { recursive: true, force: true }));
const { library: _library, ...catalog } = await loadCatalog();
await buildSet({ ...catalog, brand: brands.pebble, name: 'pebble', sectors: ['fashion'], folder });
fs.writeFileSync(path.join(folder, 'package.json'), '{ "type": "module" }');
const read = (file) => fs.readFileSync(path.join(folder, file), 'utf8');
const load = (file) => import(pathToFileURL(path.join(folder, file)).href);

test('drawings can be imported and read back from the file', async () => {
  const icons = await load('drawings/icons.js');
  const text = await load('drawings/text.js');
  assert.deepEqual(readExports(folder, 'icons', ['Cart', 'Menu']), [icons.Cart, icons.Menu]);
  assert.deepEqual(readExports(folder, 'text', ['Cart']), [text.Cart]);
  assert.equal(icons.CartIcon, icons.Cart);
  assert.equal(icons.Cart.name, 'cart');
  assert.deepEqual(Object.keys(icons.Cart.states.default), ['16', '20', '24']);
});

test('iconify.json holds the same drawings as the SVG files', () => {
  const { prefix, info, icons, width, height } = JSON.parse(read('iconify.json'));
  assert.equal(prefix, 'terzicon-pebble');
  assert.deepEqual([width, height], [24, 24]);
  const files = fs.readdirSync(path.join(folder, 'svg')).map((file) => file.slice(0, -4));
  assert.deepEqual(Object.keys(icons).sort(), files.sort());
  assert.equal(info.total, files.length);
  const { colors } = JSON.parse(read('icons.json'));
  for (const [name, { body }] of Object.entries(icons)) {
    // The names and colors that the Iconify tools accept.
    assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    const plain = body
      .replaceAll('stroke="none" ', '')
      .replaceAll('var(--terzicon-ink,currentColor)', colors.i)
      .replaceAll(seeThrough(colors.t), colors.t)
      .replace(/var\(--terzicon-\w+,(#\w+)\)/g, '$1');
    assert.equal(read(`svg/${name}.svg`).match(/<svg[^>]*>(.*)<\/svg>/)[1], plain, name);
  }
});

test('every name is exported once, also with all icons', () => {
  const dist = new URL('../dist/', import.meta.url);
  for (const module of ['react', 'vue', 'svelte', 'drawings']) {
    for (const file of [module === 'drawings' ? 'icons' : 'index', 'text']) {
      const types = fs.readFileSync(new URL(`${module}/${file}.d.ts`, dist), 'utf8');
      const names = [...types.matchAll(/^export (?:const (\w+)|(?:type )?\{ (.+?) \})/gm)].flatMap(
        ([, name, list]) =>
          name ? [name] : list.split(', ').map((item) => item.split(' as ').at(-1)),
      );
      const twice = names.filter((name, i) => names.indexOf(name) !== i);
      assert.deepEqual(twice, [], `${module}/${file}.d.ts`);
      assert.ok(names.length > 1300);
    }
  }
});

test('the package offers what a set of a brand offers', () => {
  const file = new URL('../package.json', import.meta.url);
  const base = JSON.parse(fs.readFileSync(file));
  assert.deepEqual(base.exports, setExports('./dist'));
  assert.deepEqual(
    { peerDependencies: base.peerDependencies, peerDependenciesMeta: base.peerDependenciesMeta },
    peers(),
  );
  for (const value of Object.values(setExports('.'))) {
    for (const target of Object.values(typeof value === 'string' ? { value } : value)) {
      if (!target.includes('*')) assert.ok(fs.existsSync(path.join(folder, target)), target);
    }
  }
});
