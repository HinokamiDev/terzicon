// Notices every change in every drawing: all icons, in four brands, all states, all sizes and next to
// text. When you changed a drawing on purpose, run: npm run accept-drawings
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import test from 'node:test';
import { brands } from '../../../tools/brands.js';
import { BASE_BRAND, completeBrand } from '../brand.js';
import { loadIcons } from '../load.js';
import { render } from '../render.js';

const FILE = new URL('drawings.json', import.meta.url);
const library = await loadIcons();

function fingerprint(name) {
  const hash = createHash('sha256');
  for (const brand of Object.values(brands)) {
    for (const state of [...library.statesOf(name), 'two-tone']) {
      const sizes = [64, 48, 24, 20, 16].map((size) => ({ size }));
      const weights = Object.keys(brand.typeface.stems).map((weight) => ({ textWeight: +weight }));
      for (const options of [...sizes, ...weights]) {
        // Mask ids count up during a run, so they are left out.
        const svg = render(library, name, brand, { ...options, state });
        hash.update(svg.replace(/c\d+_(\d+)/g, 'm$1'));
      }
    }
  }
  return hash.digest('hex').slice(0, 12);
}

const now = Object.fromEntries(library.names.sort().map((name) => [name, fingerprint(name)]));

if (process.env.ACCEPT) {
  fs.writeFileSync(FILE, JSON.stringify(now, null, 2) + '\n');
}

test('no drawing changed by accident', () => {
  const accepted = JSON.parse(fs.readFileSync(FILE));
  const changed = Object.keys(now).filter((name) => now[name] !== accepted[name]);
  const lost = Object.keys(accepted).filter((name) => !(name in now));
  assert.deepEqual({ changed, lost }, { changed: [], lost: [] }, 'see the top of this file');
});

test('drawings hold no broken numbers', () => {
  for (const name of library.names) {
    for (const brand of Object.values(brands)) {
      assert.doesNotMatch(render(library, name, brand), /NaN|undefined|Infinity/, name);
    }
  }
});

test('the default variant follows the brand', () => {
  const same = (name, brand) =>
    render(library, 'cart', brand).replace(/c\d+_/g, '') ===
    render(library, name, brand).replace(/c\d+_/g, '');
  assert.ok(same('cart-handbag', brands.harbor));
  assert.ok(same('cart-bag', brands.pebble));
  assert.ok(same('cart-wheels', brands.volta));
});

test('corners that all but vanish leave no broken numbers behind a sign', () => {
  const brand = { ...completeBrand(BASE_BRAND), radius: 0.01, roundCaps: false, weight: 2.31 };
  assert.doesNotMatch(render(library, 'find-a-car', brand, { size: 48 }), /NaN/);
});
