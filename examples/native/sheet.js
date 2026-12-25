// The test sheet: every example app draws these cells at the same place, compare.js draws them in a
// browser from the SVG files.
import fs from 'node:fs';
import path from 'node:path';

export const ICONS = [
  'home',
  'search',
  'favorite',
  'cart',
  'account',
  'notification',
  'star',
  'price',
  'delivery',
  'chevron-right',
];

/** Cells are squares of 44 units, 8 in a row, and start 100 units from the top. */
export const GRID = { cell: 44, columns: 8, top: 100, fontSize: 20 };

export function sheetFor(folder, brand = {}) {
  const set = JSON.parse(fs.readFileSync(path.join(folder, 'icons.json'), 'utf8'));
  const { weights, em, align } = set.text;
  const cells = ICONS.flatMap((name) => {
    const icon = set.icons.find((entry) => entry.name === name);
    const states = ['default', ...icon.states];
    const alone = states.flatMap((state) => set.sizes.map((size) => ({ name, state, size })));
    const besideText = [400, 600]
      .map((weight) => weights.findLast((known) => known <= weight))
      .map((weight) => ({ name, state: 'default', weight }));
    const mirrored = icon.mirrorInRtl ? [{ name, state: 'default', size: 24, rtl: true }] : [];
    return [...alone, ...besideText, ...mirrored];
  });
  const { ink = '#14161A', background = '#FFFFFF' } = brand;
  return { ...GRID, em, align, ink, background, colors: set.colors, cells };
}
