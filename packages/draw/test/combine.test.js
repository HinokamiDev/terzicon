// Combinations such as "camera+off": found by every spelling, never drawn twice, never heavier than the
// icon they come from, and whole in every state.
import assert from 'node:assert/strict';
import test from 'node:test';
import { brands } from '../../../tools/brands.js';
import { BASE_BRAND, HEAVIEST, completeBrand } from '../brand.js';
import { FACE_SIGNS, SIGNS, fitOf, parseCombination, suits } from '../combine.js';
import { FITS } from '../fits.js';
import { loadIcons } from '../load.js';
import { render } from '../render.js';

const library = await loadIcons();
const bases = library.names.filter((name) => {
  const { mark, stands, variants, options } = library.get(name);
  return !mark && !stands && !variants && !options.logo;
});
const heavy = { ...completeBrand(BASE_BRAND), weight: HEAVIEST };
const strokes = (svg) =>
  [...svg.matchAll(/stroke="#14161A" stroke-width="([\d.]+)"/gi)].map(([, width]) => +width);

test('a combination can be written with a plus, with a dash and in other words', () => {
  const name = library.get('umbrella+lock').name;
  assert.equal(name, 'umbrella-lock');
  assert.equal(library.get('umbrella-lock').name, name);
  assert.equal(library.get('cloud+remove').name, 'cloud-minus');
  assert.deepEqual(parseCombination('folder+plus+inside'), {
    base: 'folder',
    sign: 'plus',
    inside: true,
  });
  assert.equal(parseCombination('camera+nothing'), null);
});

test('what is drawn already is not made again', () => {
  assert.equal(library.get('package+check').name, 'delivered');
  assert.equal(library.get('camera+off').name, 'camera-off');
  assert.equal(library.get('notification+off').name, 'mute-notifications');
  // "bank-check" is a piece of paper and not a bank with a check mark.
  assert.equal(library.get('bank+check').name, 'bank-with-check');
  assert.equal(library.get('bank-with-check').name, 'bank-with-check');
});

test('logos, signs on signs and unknown icons cannot be combined', () => {
  for (const name of ['logo-visa+off', 'delivered+lock', 'camera-off+plus', 'peacock+off']) {
    assert.throws(() => library.get(name), /No icon called/, name);
  }
});

test('a sign does not make an icon heavier than it is without one', () => {
  const heavier = bases.filter((name) => {
    if (!suits(name, 'check')) return false;
    const alone = Math.max(0, ...strokes(render(library, name, heavy)));
    const all = strokes(render(library, `${name}+check`, heavy));
    return alone && all.length && Math.max(...all) > Math.max(alone, 2.3) + 0.01;
  });
  assert.deepEqual(heavier, []);
});

test('combinations are whole in every brand, state and size', () => {
  for (const [i, name] of bases.entries()) {
    const brand = Object.values(brands)[i % 4];
    const signs = [SIGNS[i % SIGNS.length], 'off'].filter((sign) => suits(name, sign));
    const inside = fitOf(name).face ? FACE_SIGNS.map((sign) => `${sign}+inside`) : [];
    for (const sign of [...signs, ...inside]) {
      const combined = `${name}+${sign}`;
      for (const state of [...library.statesOf(combined), 'two-tone']) {
        for (const place of [{ size: 16 }, { size: 24 }, { size: 48 }, { textWeight: 600 }]) {
          const svg = render(library, combined, brand, { state, ...place });
          assert.doesNotMatch(svg, /NaN|undefined|Infinity|null/, `${combined} ${state}`);
        }
      }
    }
  }
});

test('the list of fits knows only icons that are here', () => {
  assert.deepEqual(
    Object.keys(FITS).filter((name) => !bases.includes(name)),
    [],
  );
});
