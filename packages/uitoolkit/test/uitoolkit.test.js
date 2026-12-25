// The files of `terzicon get … --format uitoolkit`. Needs the base set: npm run build
import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { readSet } from '../../terzicon/src/cli/read-set.js';
import { readDrawings } from '../../terzicon/src/cli/platforms.js';
import { uitoolkitFiles } from '../index.js';

const BASE = fileURLToPath(new URL('../../terzicon/dist', import.meta.url));
const set = readSet(BASE);
const drawingsOf = readDrawings(BASE, set.icons);
const filesFor = (changes, ...names) => {
  const icons = names.map((name) => set.icons.find((icon) => icon.name === name));
  return Object.fromEntries(uitoolkitFiles({ set: { ...set, ...changes }, icons, drawingsOf }));
};

test('the text file of an icon has every state, size and text weight', () => {
  const files = filesFor({}, 'cart', 'chevron-right');
  const lines = files['Resources/Terzicon/cart.txt'].trim().split('\n');
  const { sizes, text } = drawingsOf({ name: 'cart' });
  const count = (states) =>
    Object.values(states).reduce((sum, drawings) => sum + Object.keys(drawings).length, 0);
  assert.equal(lines.length, count(sizes) + count(text));
  for (const line of lines) {
    assert.match(line, /^(size|text)\t[a-z-]+\t\d+\t[iast]\tM[MLQCZ\d .-]+Z$/);
  }
  assert.match(files['Resources/Terzicon/chevron-right.txt'], /^mirror\n/);
});

test('every step of a path has its own letter, which is all that the element reads', () => {
  const points = { M: 1, L: 1, Q: 2, C: 3 };
  for (const icon of set.icons.filter(({ name }) => /^(cart|star|delivery|account)$/.test(name))) {
    for (const [, letter, rest] of filesFor({}, icon.name)[
      `Resources/Terzicon/${icon.name}.txt`
    ].matchAll(/([MLQC])([\d .-]+)/g)) {
      const numbers = rest.match(/-?(?:\d+\.?\d*|\.\d+)/g);
      assert.equal(numbers.length, points[letter] * 2, letter + rest);
    }
  }
});

test('the element knows the brand: its colors and the size next to text', () => {
  const plain = filesFor({}, 'cart')['TerziconIcon.cs'];
  assert.match(plain, /Accent = null;/);
  assert.ok(plain.includes(`TextSize = ${set.text.em}f;`));
  const colors = { i: '#101010', a: '#D2502B' };
  const branded = filesFor({ colors }, 'cart')['TerziconIcon.cs'];
  assert.match(branded, /Accent = "#D2502B";/);
  assert.match(branded, /Tint = null;/);
});
