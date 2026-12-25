// A sign makes room for itself in the drawing behind it. What stays must be whole: no line that lost
// half of its width, no splinters and no crumbs.
import assert from 'node:assert/strict';
import test from 'node:test';
import { brands } from '../../../tools/brands.js';
import { loadIcons } from '../../draw/load.js';
import { profileForSize, profileForText } from '../../draw/brand.js';
import { LIMITS } from '../../draw/limits.js';
import { render } from '../../draw/render.js';
import { loadFlattener } from '../src/flatten/load-skia.js';
import { distanceTo, fillGrid, piecesOf, STEPS } from './grid.js';

const library = await loadIcons();
const { flatten } = await loadFlattener();
const withSign = library.names.filter((name) => library.get(name).mark);

const ink = (svg) => fillGrid(flatten(svg).map(([, data]) => data));

/** Ink that a pen of this width cannot draw: the parts that are thinner than it. */
function thinnerThan(width, grid) {
  const radius = (width / 2) * STEPS;
  const inside = distanceTo(grid, 0);
  const core = grid.map((_, i) => (inside[i] > radius ? 1 : 0));
  const reach = distanceTo(core, 1);
  return grid.map((filled, i) => (filled && reach[i] > radius + 1 ? 1 : 0));
}

function damageOf(name, brand, state, place) {
  const { base, variant } = library.resolve(name, brand).mark;
  const behind = render(library, variant ? `${base}-${variant}` : base, brand, { state, ...place });
  const drawing = ink(render(library, name, brand, { state, ...place }));
  const whole = ink(behind);
  const { maxWeight } = library.get(name).options;
  const limit = LIMITS[library.resolve(name, brand).name];
  const { weight, contrast = 1 } = place.textWeight
    ? profileForText(brand, place.textWeight, maxWeight)
    : profileForSize(brand, place.size, { maxWeight, limit });

  const top = library.shapesOf(name, brand).corner === 'top';
  const isSign = ({ area, left, top: up, right, bottom }) =>
    area > 1.5 && left >= 10.5 && right <= 23 && (top ? bottom <= 12 : up >= 12);
  const pieces = piecesOf(drawing);
  const signs = pieces.filter(isSign);
  const rest = drawing.slice();
  for (const { cells } of signs) for (const cell of cells) rest[cell] = 0;

  const problems = [];
  const before = piecesOf(whole);
  const DUST = 2.5 / STEPS / STEPS; // one or two cells are the limit of the grid, not of the drawing
  const wasThere = (piece) =>
    before.some(
      (old) => Math.abs(old.area - piece.area) < 0.3 && Math.abs(old.left - piece.left) < 0.3,
    );
  for (const piece of pieces.filter((one) => one.area > DUST && !isSign(one) && !wasThere(one))) {
    const { area } = piece;
    if (area < weight * weight * contrast * 0.7)
      problems.push(
        `crumb of ${area.toFixed(2)} at ${piece.left.toFixed(1)} ${piece.top.toFixed(1)}`,
      );
  }
  // Half of the thinnest line this brand draws. Thin tips that the icon has without a sign are fine.
  const half = (weight * 0.78 * contrast) / 2;
  const known = distanceTo(thinnerThan(half, whole), 1);
  const thin = thinnerThan(half, rest).map((on, i) => (on && known[i] > 3 ? 1 : 0));
  for (const { area, left, top: up } of piecesOf(thin)) {
    if (area > half * half * 0.5) {
      problems.push(`splinter of ${area.toFixed(2)} at ${left.toFixed(1)} ${up.toFixed(1)}`);
    }
  }
  return problems;
}

for (const [brandName, brand] of Object.entries(brands)) {
  test(`a sign leaves no halved lines, splinters or crumbs behind: ${brandName}`, () => {
    const boldest = Math.max(...Object.keys(brand.typeface.stems));
    const damaged = {};
    for (const name of withSign) {
      for (const state of library.statesOf(name)) {
        for (const place of [{ size: 24 }, { size: 16 }, { textWeight: boldest }]) {
          const problems = damageOf(name, brand, state, place);
          if (problems.length) damaged[`${name}, ${state}, ${Object.entries(place)}`] = problems;
        }
      }
    }
    assert.deepEqual(damaged, {});
  });
}
