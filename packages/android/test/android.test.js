// The files of `terzicon get … --format android`. Needs the base set: npm run build
import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { readSet } from '../../terzicon/src/cli/read-set.js';
import { readDrawings } from '../../terzicon/src/cli/platforms.js';
import { androidFiles } from '../index.js';

const BASE = fileURLToPath(new URL('../../terzicon/dist', import.meta.url));
const set = readSet(BASE);
const drawingsOf = readDrawings(BASE, set.icons);
const filesFor = (changes, ...names) => {
  const icons = names.map((name) => set.icons.find((icon) => icon.name === name));
  return Object.fromEntries(androidFiles({ set: { ...set, ...changes }, icons, drawingsOf }));
};
const files = filesFor({}, 'cart', 'chevron-right', 'star');
const drawable = (name) => files[`res/drawable/${name}.xml`];

test('file names are valid resource names', () => {
  for (const file of Object.keys(files).filter((name) => name.startsWith('res/'))) {
    assert.match(file, /^res\/(drawable|values)\/[a-z][a-z0-9_]*\.xml$/);
  }
});

test('every drawable that is mentioned exists', () => {
  for (const [file, content] of Object.entries(files)) {
    for (const [, name] of content.matchAll(/@drawable\/(\w+)/g)) {
      assert.ok(drawable(name), `${file}: ${name}`);
    }
  }
});

test('an icon follows the selected state of its view, if it has one', () => {
  assert.match(drawable('terzicon_cart'), /state_selected="true".*terzicon_cart_selected"/);
  assert.match(drawable('terzicon_cart_badge_16'), /terzicon_cart_selected_badge_16"/);
  assert.match(drawable('terzicon_chevron_right'), /^<\?xml.*\n<vector/);
  assert.match(drawable('terzicon_star_half'), /<vector/);
});

test('24, 20 and 16 are separate drawings', () => {
  const shape = (name) => drawable(name).match(/pathData="([^"]+)/)[1];
  assert.match(drawable('terzicon_cart_normal_20'), /android:width="20dp"/);
  assert.notEqual(shape('terzicon_cart_normal'), shape('terzicon_cart_normal_16'));
});

test('next to text, the level picks the weight', () => {
  const levels = [...drawable('terzicon_cart_text').matchAll(/maxLevel="(\d+)".*_(\d+)"/g)];
  assert.deepEqual(
    levels.map(([, level, weight]) => [+level, +weight]),
    [
      [350, 300],
      [450, 400],
      [550, 500],
      [650, 600],
      [1000, 700],
    ],
  );
  const { em, align } = set.text;
  const span = files['java/terzicon/TerziconSpan.java'];
  assert.ok(span.includes(`SIZE = ${em}f`) && span.includes(`ALIGN = ${align}f`));
});

test('the line takes the color of the text, other colors are resources', () => {
  assert.doesNotMatch(Object.values(files).join(''), /@color/);
  const branded = filesFor({ colors: { i: '#101010', a: '#D2502B' } }, 'cart');
  assert.match(branded['res/values/terzicon.xml'], /name="terzicon_accent">#D2502B</);
  assert.match(branded['res/drawable/terzicon_cart_normal.xml'], /attr\/textColorPrimary/);
});

test('icons with a direction turn around in right to left languages', () => {
  assert.match(drawable('terzicon_chevron_right'), /autoMirrored="true"/);
  assert.doesNotMatch(drawable('terzicon_cart_normal'), /autoMirrored/);
});
