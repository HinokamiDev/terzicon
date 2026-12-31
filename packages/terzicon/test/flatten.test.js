import assert from 'node:assert/strict';
import test from 'node:test';
import { brands } from '../../../tools/brands.js';
import { BASE_BRAND, completeBrand } from '../../draw/brand.js';
import { loadIcons } from '../../draw/load.js';
import { render } from '../../draw/render.js';
import { loadFlattener } from '../src/flatten/load-skia.js';

const { flatten, areaOf, stats } = await loadFlattener();
const wrap = (content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${content}</svg>`;
const areaOfOnly = (svg) => {
  const paths = flatten(svg);
  assert.equal(paths.length, 1);
  return areaOf(paths[0][1]);
};
const near = (actual, expected, tolerance) =>
  assert.ok(Math.abs(actual - expected) < tolerance, `${actual}, expected ${expected}`);

test('strokes become shapes of the right size', () => {
  const ring = '<circle cx="12" cy="12" r="8" fill="none" stroke="#000" stroke-width="2"/>';
  near(areaOfOnly(wrap(ring)), Math.PI * 32, 0.1);
  const line =
    '<path d="M4 12H20" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"/>';
  near(areaOfOnly(wrap(line)), 32 + Math.PI, 0.05);
});

test('overlaps count once and masks cut', () => {
  const overlap = '<path d="M2 2h20v20h-20z"/><path d="M4 4h4v4H4z"/>';
  near(areaOfOnly(wrap(overlap)), 400, 0.01);
  const cut =
    '<mask id="a"><path fill="#fff" d="M0 0h24v24H0z"/><circle cx="12" cy="12" r="5" fill="#000"/></mask>' +
    '<path mask="url(#a)" d="M2 2h20v20H2z" fill="#123456"/>';
  near(areaOfOnly(wrap(cut)), 400 - Math.PI * 25, 0.1);
});

test('arc flags may be written without spaces', () => {
  near(areaOfOnly(wrap('<path d="M2 2a3 3 0 013 3l-3 0z"/>')), (Math.PI * 9) / 4, 0.02);
});

test('one stubborn shape does not stop a set', async () => {
  const library = await loadIcons();
  const brand = { ...completeBrand(BASE_BRAND), roundCaps: true };
  for (const weight of [1.24, 1.29, 1.34, 1.39, 2.31]) {
    flatten(render(library, 'network', { ...brand, weight }, { size: 48 }));
  }
  near(areaOfOnly(wrap('<path d="M2 2H4V4H2V2.0e0z"/>')), 4, 0.01);
});

test('icons with a sign survive the operations that Skia tends to break', async () => {
  const library = await loadIcons();
  for (const name of ['look-up-document', 'track-order', 'added-to-cart', 'store-hours']) {
    for (const brand of Object.values(brands)) {
      const [[, data]] = flatten(render(library, name, brand), { hasSign: true });
      assert.ok(areaOf(data) > 20, name);
    }
  }
  assert.equal(stats.broken, 0);
});

test('a line whose two ends just touch stays a ring', () => {
  const ring =
    'M11.952 6.445A1.3 1.3 0 0 1 11.717 6.767L6.767 11.717A1.3 1.3 0 0 1 4.929 11.717L2.242 9.03A1.3 1.3 0 0 1 2.242 7.192L7.192 2.242A1.3 1.3 0 0 1 9.03 2.242L11.717 4.929A1.3 1.3 0 0 1 11.952 5.251';
  const area = (width) =>
    areaOfOnly(wrap(`<path d="${ring}" fill="none" stroke="#000" stroke-width="${width}"/>`));
  near(area(2.6), (area(2.55) + area(2.65)) / 2, 0.3);
});

test('a line that ends just around a corner has no notch', async () => {
  const library = await loadIcons();
  const brand = completeBrand({ ...BASE_BRAND, radius: 0, weight: 1.72, roundCaps: false });
  const svg = render(library, 'stairs+incoming', brand, { size: 48, textWeight: 700 });
  // The upper steps have eight corners. A notch would add two.
  const [upper] = flatten(svg)[0][1].split('Z');
  assert.equal(upper.match(/L/g).length, 8);
});

test('the room for a sign is cut out of a slanted area too', async () => {
  const library = await loadIcons();
  for (const weight of [1.3, 1.6, 2.16, 2.8]) {
    const brand = completeBrand({ ...BASE_BRAND, radius: 0, weight, roundCaps: true });
    const options = { state: 'selected', size: 20, textWeight: 300 };
    flatten(render(library, 'screwdriver+search', brand, options), { hasSign: true });
  }
  assert.equal(stats.broken, 0);
});
