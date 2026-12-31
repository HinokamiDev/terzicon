// How every icon takes a sign: node tools/measure-fits.js
// All of them take about five minutes. With --check it takes another sample every time and only says
// whether the list still holds.
// Writes packages/draw/fits.js. The sign goes where the icon loses least, and nowhere when what is left
// falls apart. Numbers cannot tell whether a picture is still understood, so every icon was looked at
// as well: what that showed is in tools/fits-by-eye.json, which wins.
import fs from 'node:fs';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { isDeepStrictEqual } from 'node:util';
import prettier from 'prettier';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { BASE_BRAND, completeBrand } from '../packages/draw/brand.js';
import { FITS } from '../packages/draw/fits.js';
import { OFF, SIGNS } from '../packages/draw/combine.js';
import { loadIcons } from '../packages/draw/load.js';
import { render } from '../packages/draw/render.js';
import { brands } from './brands.js';
import { loadFlattener } from '../packages/terzicon/src/flatten/load-skia.js';
import { STEPS, fillGrid, piecesOf } from '../packages/terzicon/test/grid.js';

/** Written the way the formatter of this repository would. */
const format = async (code) =>
  prettier.format(code, {
    ...(await prettier.resolveConfig(fileURLToPath(FILE))),
    parser: 'babel',
  });
const FILE = new URL('../packages/draw/fits.js', import.meta.url);
const BY_EYE = new URL('fits-by-eye.json', import.meta.url);
const SIDE = 24 * STEPS;

const base = completeBrand(BASE_BRAND);
const STYLES = [
  { ...base, radius: 0, sharp: true, roundCaps: false, weight: 1.5 },
  { ...base, radius: 0.6, roundCaps: false },
  { ...base, radius: 3.6, roundCaps: true, weight: 2.45 },
];

/** Whether a cell belongs to the sign. Nothing of the icon is left there. */
function isUnderSign(cell, { place }, { weight }) {
  const x = ((cell % SIDE) + 0.5) / STEPS;
  const y = (Math.floor(cell / SIDE) + 0.5) / STEPS;
  if (place === 'bottom') return x > 13 && y > 13;
  if (place === 'top') return x > 13 && y < 11;
  const away = place === 'across' ? x - y : x + y - 24;
  return Math.abs(away) / Math.SQRT2 < weight / 2 + 0.4;
}

const SAMPLE = 80;
const CRUMB = 1.3; // square units; the dot of an i has 5
const CORNER_SIGNS = SIGNS.filter((sign) => sign !== OFF);
const LEAST_KEPT = { corner: 0.6, slash: 0.45 };
const MOST_CRUMBS = { corner: 0, slash: 1 };
/** The usual place wins unless another one is better by this much: signs should stand in one place. */
const CLEARLY_BETTER = 0.15;

/**
 * Icons that their outline alone explains. Only they can carry a sign on their face, because everything
 * else on it goes away: a clock, a coin and a tire would all be the same circle.
 */
const PLAIN_FACES = new Set(
  `archive backpack circle document folder hexagon home invoice notebook octagon pentagon shield square
  tablet wallet warranty-shield`.split(/\s+/),
);

/** The largest empty square on the face of an icon, for a sign that stands there: [x, y, reach]. */
function faceOf(grids) {
  const AIR = 1.2;
  const SMALLEST = 2.9;
  const LARGEST = 4.3;
  let found = null;
  const inside = grids.map((grid) => {
    // Paper that is not connected to the edge of the canvas is on the icon.
    const open = grid.map((ink) => 1 - ink);
    const outer = piecesOf(open).filter(({ left, top }) => left === 0 || top === 0);
    for (const { cells } of outer) for (const cell of cells) open[cell] = 0;
    return open.map((on, i) => (open[i] ? on : 0));
  });
  const isFree = (x, y, half) =>
    inside.every((grid) => {
      for (let row = y - half; row < y + half; row += 3) {
        for (let column = x - half; column < x + half; column += 3) {
          if (!grid[row * SIDE + column]) return false;
        }
      }
      return true;
    });
  for (let y = 5; y <= 19; y += 0.5) {
    for (let x = 5; x <= 19; x += 0.5) {
      for (let reach = SMALLEST; reach <= LARGEST; reach = +(reach + 0.1).toFixed(1)) {
        const half = Math.round((reach + AIR) * STEPS);
        const [column, row] = [x * STEPS, y * STEPS];
        if (Math.min(column, row) < half || Math.max(column, row) + half > SIDE) break;
        if (!isFree(column, row, half)) break;
        const away = Math.abs(x - 12) + Math.abs(y - 12) * 0.4;
        const value = reach - away * 0.25;
        if (!found || value > found.value) found = { value, at: [x, y, reach] };
      }
    }
  }
  return found?.at || null;
}

async function measure(names) {
  const [library, { flatten }] = await Promise.all([loadIcons(), loadFlattener()]);
  const grid = (name, style, hasSign) =>
    fillGrid([
      flatten(render(library, name, style, { exactWeight: true }), { hasSign })
        .map(([, data]) => data)
        .join(''),
    ]);
  /** What is left of an icon: the share of its ink and the crumbs. */
  const lossOf = (name, wholes, mark, group) => {
    const results = STYLES.map((style, i) => {
      const icon = library.get(name);
      const shapes = library.shapesOf;
      const trial = {
        ...library,
        shapesOf: (wanted, profile) => ({
          ...shapes(wanted, profile, group === 'corner'),
          ...mark,
        }),
        resolve: () => ({ ...icon, options: icon.options }),
      };
      const drawn = grid2(trial, name, style);
      const whole = wholes[i];
      let [before, after] = [0, 0];
      const rest = drawn.map((ink, k) => (ink && whole[k] && !isUnderSign(k, mark, style) ? 1 : 0));
      for (let k = 0; k < whole.length; k++) {
        before += whole[k];
        after += rest[k];
      }
      const old = piecesOf(whole);
      const crumbs = piecesOf(rest).filter(
        ({ area, left, top }) =>
          area > 0.12 &&
          area < CRUMB &&
          !old.some((one) => Math.abs(one.left - left) < 0.3 && Math.abs(one.top - top) < 0.3),
      );
      return { kept: after / before, crumbs: crumbs.length };
    });
    return {
      kept: Math.min(...results.map(({ kept }) => kept)),
      crumbs: Math.max(...results.map(({ crumbs }) => crumbs)),
    };
  };
  const grid2 = (trial, name, style) =>
    fillGrid([
      flatten(render(trial, name, style, { exactWeight: true }), { hasSign: true })
        .map(([, data]) => data)
        .join(''),
    ]);
  // Icons that come with a sign in the set already keep its corner.
  const settled = new Map();
  for (const { mark } of library.names.map(library.get)) {
    if (!mark) continue;
    const { name, options } = mark.variant
      ? library.get(`${mark.base}-${mark.variant}`)
      : library.resolve(mark.base, base);
    settled.set(name, options.signCorner || library.get(mark.base).options.signCorner || 'bottom');
  }
  return names.map((name) => {
    const wholes = STYLES.map((style) => grid(name, style, false));
    const choose = (group, places, fixed) => {
      const tried = places.map(([key, mark]) => {
        const { kept, crumbs } = lossOf(name, wholes, mark, group);
        return { key, kept, crumbs, value: kept - crumbs * 0.06 };
      });
      const [usual, other] = tried;
      if (fixed) return { key: fixed, kept: 1, crumbs: 0 };
      return other.value > usual.value + CLEARLY_BETTER ? other : usual;
    };
    const corner = choose(
      'corner',
      [
        ['bottom', { sign: 'check', place: 'bottom' }],
        ['top', { sign: 'check', place: 'top' }],
      ],
      settled.get(name),
    );
    const slash = choose('slash', [
      ['down', { sign: 'off', place: 'across' }],
      ['up', { sign: 'off', place: 'across-up' }],
    ]);
    const piecesOfDrawing = (from, brand, hasSign) =>
      piecesOf(
        fillGrid([
          flatten(render(from, name, brand), { hasSign })
            .map(([, data]) => data)
            .join(''),
        ]),
      );
    const known = new Map();
    const piecesIn = (brand) => {
      if (!known.has(brand)) known.set(brand, piecesOfDrawing(library, brand, false));
      return known.get(brand);
    };
    // The four brands of the tests use every setting there is. No crumb may be left in any of them.
    const isWhole = (sign, place) =>
      Object.values(brands).every((brand) => {
        const trial = {
          ...library,
          shapesOf: (wanted, profile) => ({
            ...library.shapesOf(wanted, profile, sign !== 'off'),
            sign,
            place,
          }),
        };
        const before = piecesIn(brand);
        const wasThere = (piece) =>
          before.some(
            (old) =>
              Math.abs(old.area - piece.area) < 0.3 &&
              Math.abs(old.left - piece.left) < 0.3 &&
              Math.abs(old.top - piece.top) < 0.3,
          );
        const least = Math.min(brand.weight, 2.4) ** 2 * (brand.contrast || 1) * 0.7;
        return !piecesOfDrawing(trial, brand, true).some(
          (piece) => piece.area > 0.02 && piece.area < least && !wasThere(piece),
        );
      });
    // Signs differ in shape: a truck is wider than a check mark, and an arrow cuts elsewhere.
    const fails = (sign) =>
      !isWhole(sign, corner.key) ||
      lossOf(name, wholes, { sign, place: corner.key }, 'corner').kept < LEAST_KEPT.corner;
    const isPossible =
      settled.has(name) ||
      (corner.kept >= LEAST_KEPT.corner && corner.crumbs <= MOST_CRUMBS.corner);
    const ruined = isPossible ? CORNER_SIGNS.filter(fails) : [];
    // An icon that takes only a few of them takes none: nobody could learn which.
    if (ruined.length > CORNER_SIGNS.length / 2 && !settled.has(name)) corner.crumbs = Infinity;
    if (!isWhole('off', slash.key === 'up' ? 'across-up' : 'across')) slash.crumbs = Infinity;
    const shapes = STYLES.map((style) => library.shapesOf(name, style).shape);
    const face =
      PLAIN_FACES.has(name) && shapes[0].body?.length
        ? faceOf(
            STYLES.map((style) => {
              const bare = {
                ...library,
                shapesOf: (wanted, profile) => {
                  const { shape } = library.shapesOf(wanted, profile);
                  return { shape: { ...shape, details: null, dots: null, holes: null } };
                },
              };
              return fillGrid([
                flatten(render(bare, name, style, { exactWeight: true }), {})
                  .map(([, data]) => data)
                  .join(''),
              ]);
            }),
          )
        : null;
    return [name, { corner, slash, face, not: ruined }];
  });
}

/** Only what differs from the usual. */
function entryOf({ corner, slash, face, not }, seen = {}) {
  const pick = (group, { key, kept, crumbs }) =>
    kept >= LEAST_KEPT[group] && crumbs <= MOST_CRUMBS[group] ? key : null;
  const fit = {
    corner: pick('corner', corner),
    slash: pick('slash', slash),
    ...(face ? { face } : {}),
    ...seen,
  };
  if (fit.corner === 'bottom') delete fit.corner;
  if (fit.slash === 'down') delete fit.slash;
  if (!fit.face) delete fit.face;
  if (fit.corner !== null && not.length) fit.not = not;
  return fit;
}

if (isMainThread) {
  const library = await loadIcons();
  const checkOnly = process.argv.includes('--check');
  const all = library.names.filter((name) => {
    const { mark, stands, options, variants } = library.get(name);
    return !mark && !stands && !options.logo && !variants;
  });
  const names = checkOnly ? all.sort(() => Math.random() - 0.5).slice(0, SAMPLE) : all;
  const count = Math.max(1, os.availableParallelism() - 2);
  const parts = await Promise.all(
    Array.from({ length: count }, (_, part) => {
      const share = names.filter((_, i) => i % count === part);
      return new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: share });
        worker.on('message', resolve);
        worker.on('error', reject);
      });
    }),
  );
  const results = Object.fromEntries(parts.flat());
  if (process.env.RAW) fs.writeFileSync(process.env.RAW, JSON.stringify(results));
  const seen = fs.existsSync(BY_EYE) ? JSON.parse(fs.readFileSync(BY_EYE, 'utf8')) : {};
  const unknown = Object.keys(seen).filter((name) => !all.includes(name));
  if (unknown.length) throw new Error(`fits-by-eye.json knows icons that are gone: ${unknown}`);
  if (checkOnly) {
    const same = (name) => isDeepStrictEqual(entryOf(results[name], seen[name]), FITS[name] || {});
    const changed = names.filter((name) => !same(name));
    if (changed.length) {
      console.log(`These take signs differently now: ${changed.join(', ')}`);
      console.log('Measure them again: node tools/measure-fits.js');
    } else console.log(`${names.length} icons take their signs as the list says`);
    process.exit(changed.length ? 1 : 0);
  }
  const lines = names
    .sort()
    .map((name) => [name, entryOf(results[name], seen[name])])
    .filter(([, fit]) => Object.keys(fit).length)
    .map(([name, fit]) => {
      const inner = Object.entries(fit).map(([key, value]) => {
        const text = Array.isArray(value)
          ? `[${value.map((it) => (typeof it === 'string' ? `'${it}'` : it)).join(', ')}]`
          : value && `'${value}'`;
        return `${key}: ${text}`;
      });
      return `  ${/^[a-z]+$/.test(name) ? name : `'${name}'`}: { ${inner.join(', ')} },`;
    });
  const written = await format(
    `// How each icon takes a sign, where it differs from the usual. Written by tools/measure-fits.js.\n\n/** @type {Record<string, { corner?: string | null, slash?: string | null, face?: number[], not?: string[] }>} */\nexport const FITS = {\n${lines.join('\n')}\n};\n`,
  );
  fs.writeFileSync(FILE, written);
  const without = (key) => names.filter((name) => entryOf(results[name], seen[name])[key] === null);
  console.log(
    `${names.length} icons: ${without('corner').length} take no sign in a corner, ${without('slash').length} no slash, ${names.filter((name) => entryOf(results[name], seen[name]).face).length} have a face`,
  );
} else {
  parentPort.postMessage(await measure(workerData));
}
