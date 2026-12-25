import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';
import { brands } from '../../../tools/brands.js';
import { sheetForFigma, svgForFigma } from '../copy.js';

const plain = (file) =>
  fs.readFileSync(new URL(`../../terzicon/dist/svg/${file}.svg`, import.meta.url), 'utf8');
const attributes = (svg, name) =>
  [...svg.matchAll(new RegExp(` ${name}="([^"]*)"`, 'g'))].map(([, value]) => value);

test('every SVG of the plain set gets names and real colors, and keeps its drawing', () => {
  const folder = new URL('../../terzicon/dist/svg/', import.meta.url);
  for (const file of fs.readdirSync(folder)) {
    const svg = fs.readFileSync(new URL(file, folder), 'utf8');
    const copied = svgForFigma({ svg, name: 'Cart' }, { ink: '#14161a' });
    assert.deepEqual(attributes(copied, 'd'), attributes(svg, 'd'), file);
    assert.deepEqual(attributes(copied, 'width'), attributes(svg, 'width'), file);
    assert.match(copied, /^<svg [^>]*id="Cart"/);
    assert.ok(!/currentColor|stroke/.test(copied), file);
    assert.equal(new Set(attributes(copied, 'id')).size, attributes(copied, 'id').length, file);
  }
});

test('layers are named after the colors of the brand', () => {
  const { ink, accent, secondary, tint } = brands.pebble;
  const paths = [tint, ink, accent.toLowerCase(), secondary, ink]
    .map((color) => `<path stroke="none" fill="${color}" d="M0 0L1 1Z"/>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">${paths}</svg>`;
  const copied = svgForFigma({ svg, name: 'Cart' }, brands.pebble);
  assert.deepEqual(attributes(copied, 'id'), [
    'Cart',
    'tint',
    'ink',
    'accent',
    'secondary',
    'ink 2',
  ]);
  // Without an accent of its own, a brand draws those shapes in its ink.
  assert.match(svgForFigma({ svg, name: 'Cart' }, { ink }), /id="ink 5"/);
});

test('several icons stand side by side', () => {
  const sheet = sheetForFigma(
    [
      { svg: plain('cart'), name: 'Cart' },
      { svg: plain('favorite-selected-20'), name: 'Favorite' },
    ],
    { ink: '#14161a' },
  );
  assert.match(sheet, /viewBox="0 0 60 24"/);
  assert.deepEqual(attributes(sheet, 'x'), ['0', '40']);
});
