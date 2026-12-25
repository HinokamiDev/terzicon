// The files of `terzicon get … --format swiftui`. Needs the base set: npm run build
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { after } from 'node:test';
import { fileURLToPath } from 'node:url';
import { readSet } from '../../terzicon/src/cli/read-set.js';
import { readDrawings } from '../../terzicon/src/cli/platforms.js';
import { swiftuiFiles } from '../index.js';

const BASE = fileURLToPath(new URL('../../terzicon/dist', import.meta.url));
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-swiftui-'));
after(() => fs.rmSync(folder, { recursive: true, force: true }));

const set = readSet(BASE);
const drawingsOf = readDrawings(BASE, set.icons);
const filesFor = (changes, ...names) => {
  const icons = names.map((name) => set.icons.find((icon) => icon.name === name));
  return Object.fromEntries(swiftuiFiles({ set: { ...set, ...changes }, icons, drawingsOf }));
};
const files = filesFor({}, 'cart', 'chevron-right');
const symbol = (name) => files[`Terzicon.xcassets/${name}.symbolset/${name}.svg`];

test('every state and size is a symbol, named the way iOS looks for it', () => {
  for (const name of ['cart', 'cart.fill', 'cart.badge', 'cart.badge.fill', 'cart.16.badge.fill']) {
    assert.ok(symbol(name), name);
  }
});

test('a symbol next to text has all nine weights in three scales', () => {
  assert.equal(symbol('cart').match(/<g id="\w+-[SML]">/g).length, 27);
  assert.equal(symbol('cart.24').match(/<g id="\w+-[SML]">/g).length, 1);
  const shape = (weight) => symbol('cart').match(`<g id="${weight}-M">.* d="M[\\d.]+ ([^"]+)"`)[1];
  assert.notEqual(shape('Regular'), shape('Semibold'));
});

test('icons with a direction turn around in right to left languages', () => {
  const contents = (name) => files[`Terzicon.xcassets/${name}.symbolset/Contents.json`];
  assert.match(contents('chevron-right'), /"language-direction": "left-to-right"/);
  assert.doesNotMatch(contents('cart'), /language-direction/);
});

test('brand colors go into the catalog, the plain set has none', () => {
  assert.ok(!Object.keys(files).some((file) => file.includes('.colorset')));
  const colors = { i: '#101010', a: '#D2502B', t: '#E3EAF2' };
  const branded = filesFor({ colors }, 'cart');
  const accent = branded['Terzicon.xcassets/terzicon-accent.colorset/Contents.json'];
  assert.deepEqual(JSON.parse(accent).colors[0].color.components, {
    alpha: '1.000',
    red: '0xD2',
    green: '0x50',
    blue: '0x2B',
  });
  assert.ok(branded['Terzicon.xcassets/terzicon-tint.colorset/Contents.json']);
  assert.ok(!Object.keys(branded).some((file) => file.includes('secondary')));
});

const hasXcode = spawnSync('xcrun', ['--find', 'actool']).status === 0;
test('Xcode accepts the catalog', { skip: !hasXcode && 'needs Xcode' }, () => {
  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(folder, file)), { recursive: true });
    fs.writeFileSync(path.join(folder, file), content);
  }
  const options =
    '--platform iphonesimulator --minimum-deployment-target 17.0 --warnings --errors --compile';
  const args = ['actool', 'Terzicon.xcassets', ...options.split(' '), folder];
  const { stdout } = spawnSync('xcrun', args, { cwd: folder, encoding: 'utf8' });
  assert.doesNotMatch(stdout, /<key>com\.apple\.actool\.(document\.)?(warnings|errors)<\/key>/);
  assert.ok(fs.existsSync(path.join(folder, 'Assets.car')));
});
