// The files of `terzicon get … --format flutter`. Needs the base set: npm run build
import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { readDrawings } from '../../terzicon/src/cli/platforms.js';
import { readSet } from '../../terzicon/src/cli/read-set.js';
import { flutterFiles } from '../index.js';

const BASE = fileURLToPath(new URL('../../terzicon/dist', import.meta.url));
const set = readSet(BASE);
const drawingsOf = readDrawings(BASE, set.icons);
const filesFor = (changes, icons) =>
  Object.fromEntries(flutterFiles({ set: { ...set, ...changes }, icons, drawingsOf }));
const pick = (...names) => names.map((name) => set.icons.find((icon) => icon.name === name));

test('every icon has a valid file name and a constant of its own', () => {
  const files = filesFor({}, set.icons);
  assert.equal(Object.keys(files).length, set.icons.length + 1);
  const constants = Object.entries(files).flatMap(([file, content]) => {
    assert.match(file, /^[a-z][a-z0-9_]*\.dart$/);
    return content.match(/(?<=^const )\w+Icon(?= = TerziconData)/gm) || [];
  });
  assert.equal(new Set(constants).size, set.icons.length);
  assert.ok(constants.every((name) => /^[a-z]\w*$/.test(name)));
});

test('an icon has its states, sizes and text weights', () => {
  const files = filesFor({}, pick('add-to-cart', 'cart', 'chevron-right'));
  assert.match(files['add_to_cart.dart'], /const addToCartIcon = TerziconData\(/);
  const cart = files['cart.dart'];
  assert.equal(cart.match(/^ {4}'selected-badge': \{$/gm).length, 2);
  for (const size of [24, 20, 16])
    assert.match(cart, new RegExp(`^      ${size}: \\[\\('i', 'M`, 'm'));
  assert.match(files['chevron_right.dart'], /mirrorInRtl: true/);
  assert.doesNotMatch(cart, /mirrorInRtl/);
});

test('the widget knows the brand: its colors and the size next to text', () => {
  const plain = filesFor({}, [])['terzicon.dart'];
  assert.match(plain, /_accent = null;/);
  assert.ok(plain.includes(`_textSize = ${set.text.em};`));
  assert.ok(plain.includes(`_textAlign = ${set.text.align};`));
  const colors = { i: '#101010', a: '#d2502b' };
  assert.match(filesFor({ colors }, [])['terzicon.dart'], /_accent = Color\(0xFFD2502B\);/);
});
