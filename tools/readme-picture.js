// Draws the picture of the README: the same icons in four made-up brands. Only with what
// `terzicon adapt` can measure on a site, so that nobody expects more than the command gives.
import fs from 'node:fs';
import { loadIcons } from '../packages/draw/load.js';
import { render } from '../packages/draw/render.js';
import { brands } from './brands.js';

const ICONS = [
  ['cart', 'badge'],
  ['favorite', 'selected'],
  ['account'],
  ['delivery'],
  ['store'],
  ['appointment'],
  ['lock', 'selected'],
  ['return'],
  ['gift'],
  ['notification', 'selected-badge'],
];
const CELL = 84;
const ICON = 44;
const PAPER = ['#F3F1EC', '#FFFFFF', '#FBF1F5'];

const library = await loadIcons();
const width = ICONS.length * CELL;
const BY_HAND = ['tint', 'corners', 'variants'];
const measurable = (brand) =>
  Object.fromEntries(Object.entries(brand).filter(([key]) => !BY_HAND.includes(key)));
const rows = Object.values(brands).map((made, row) => {
  const brand = measurable(made);
  const icons = ICONS.map(([name, state], column) => {
    const x = column * CELL + (CELL - ICON) / 2;
    const y = row * CELL + (CELL - ICON) / 2;
    const svg = render(library, name, brand, { state, size: 24, width: ICON });
    return svg.replace('<svg ', `<svg x="${x}" y="${y}" `);
  });
  const paper = brand.background || PAPER[row];
  return `<rect y="${row * CELL}" width="${width}" height="${CELL}" fill="${paper}"/>${icons.join('')}`;
});
const height = rows.length * CELL;
fs.writeFileSync(
  new URL('../.github/brands.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}"><clipPath id="round"><rect width="${width}" height="${height}" rx="12"/></clipPath><g clip-path="url(#round)">${rows.join('')}</g></svg>\n`,
);
