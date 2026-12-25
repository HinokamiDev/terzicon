// SwiftUI: an asset catalog of custom SF Symbols, and one small view.
//
// Custom symbols behave like Apple's own: they sit on the baseline of the text, follow its size and
// weight, turn into their filled form in a tab bar and take the color around them. The name of a
// state is what the system looks for: "cart", "cart.fill", "cart.badge", "cart.badge.fill".
import fs from 'node:fs';

const VIEW = fs.readFileSync(new URL('./TerziconIcon.swift', import.meta.url), 'utf8');
const CATALOG = 'Terzicon.xcassets';
const INFO = { info: { author: 'xcode', version: 1 } };

const STATES = {
  default: '',
  selected: '.fill',
  badge: '.badge',
  'selected-badge': '.badge.fill',
  half: '.half',
};

const WEIGHTS = [
  'Ultralight',
  'Thin',
  'Light',
  'Regular',
  'Medium',
  'Semibold',
  'Bold',
  'Heavy',
  'Black',
];

// Apple's template shows a symbol at 100 points, in three rows. The scales are the ratios of
// circle.fill in SF Symbols: 93, 117 and 150 points tall.
const POINTS = 100;
const CAP_HEIGHT = 70.459;
const ROWS = {
  S: { baseline: 696, scale: 0.79 },
  M: { baseline: 1126, scale: 1 },
  L: { baseline: 1556, scale: 1.28 },
};
const COLUMN = { first: 263, width: 300 };

const NUMBER = /-?(?:\d+\.?\d*|\.\d+)/g;

/** Path data from the 24 unit grid, scaled and moved. It only holds M, L, Q, C and Z. */
const place = (data, scale, x, y) =>
  data.replace(/([MLQC])([^MLQCZ]*)/g, (_, letter, numbers) => {
    const values = numbers.match(NUMBER).map((n, i) => +(n * scale + (i % 2 ? y : x)).toFixed(3));
    return letter + values.join(' ');
  });

// Layers from back to front. `tintColor` is the color of the text; the others are in the catalog.
// The tint fills the body, so it must disappear when the whole symbol has one color.
const ROLES = {
  t: { level: 'tertiary', color: 'terzicon-tint', hidden: true },
  i: { level: 'primary', color: 'tintColor' },
  a: { level: 'secondary', color: 'terzicon-accent' },
  s: { level: 'tertiary', color: 'terzicon-secondary' },
};
const ORDER = Object.keys(ROLES);

const classOf = (role) => {
  const layer = ORDER.indexOf(role);
  const { level, color } = ROLES[role];
  return `monochrome-${layer} multicolor-${layer}:${color} hierarchical-${layer}:${level}`;
};
const STYLE = ORDER.map(
  (role, i) => `.monochrome-${i}{fill:#000000;opacity:${ROLES[role].hidden ? '0.0' : '1.0'}}`,
).join('');

/**
 * One symbol in Apple's template.
 * @param {object[]} variants  { weight, row, paths, em, align }: `em` is the size of the 24 unit grid
 *                             and `align` its lower edge, as a share of the font size
 */
function template(variants) {
  const guides = [];
  const shapes = [];
  const guide = (id, x1, x2, y1, y2) =>
    guides.push(`<line id="${id}" x1="${x1}" x2="${x2}" y1="${y1}" y2="${y2}"/>`);
  for (const [row, { baseline }] of Object.entries(ROWS)) {
    guide(`Baseline-${row}`, COLUMN.first, 3036, baseline, baseline);
    guide(`Capline-${row}`, COLUMN.first, 3036, baseline - CAP_HEIGHT, baseline - CAP_HEIGHT);
  }
  for (const { weight, row, paths, em, align } of variants) {
    const { baseline, scale } = ROWS[row];
    const name = `${weight}-${row}`;
    const left = COLUMN.first + COLUMN.width * WEIGHTS.indexOf(weight);
    const side = em * POINTS * scale;
    const middle = (align + em / 2) * POINTS;
    guide(`left-margin-${name}`, left, left, baseline - 95, baseline + 25);
    const right = +(left + side).toFixed(3);
    guide(`right-margin-${name}`, right, right, baseline - 95, baseline + 25);
    const layers = [...paths].sort(([a], [b]) => ORDER.indexOf(a) - ORDER.indexOf(b));
    const top = baseline - middle - side / 2;
    const drawn = layers.map(
      ([role, data]) => `<path class="${classOf(role)}" d="${place(data, side / 24, left, top)}"/>`,
    );
    shapes.push(`<g id="${name}">${drawn.join('')}</g>`);
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="3300" height="2200">
<style>${STYLE}</style>
<g id="Notes"><text id="template-version">Template v.5.0</text></g>
<g id="Guides">${guides.join('')}</g>
<g id="Symbols">
${shapes.join('\n')}
</g>
</svg>
`;
}

const nearest = (list, wanted) =>
  list.reduce((best, n) => (Math.abs(n - wanted) < Math.abs(best - wanted) ? n : best));

// A weight that is missing from a symbol falls back to regular, not to its neighbor. So all are there.
function textVariants(drawings, { em, align }) {
  const known = Object.keys(drawings).map(Number);
  return Object.keys(ROWS).flatMap((row) =>
    WEIGHTS.map((weight, i) => {
      const paths = drawings[nearest(known, (i + 1) * 100)];
      return { weight, row, paths, em, align };
    }),
  );
}

/** For icons that stand alone: the grid is as large as the font size. */
const sizeVariant = (paths) => [
  { weight: 'Regular', row: 'M', paths, em: 1, align: CAP_HEIGHT / POINTS / 2 - 0.5 },
];

const json = (value) => JSON.stringify(value, null, 2) + '\n';

function symbolFiles(name, variants, mirrored) {
  const folder = `${CATALOG}/${name}.symbolset`;
  const direction = mirrored ? { 'language-direction': 'left-to-right' } : {};
  const symbols = [{ filename: `${name}.svg`, idiom: 'universal', ...direction }];
  return [
    [`${folder}/${name}.svg`, template(variants)],
    [`${folder}/Contents.json`, json({ ...INFO, symbols })],
  ];
}

function colorFiles(colors) {
  return ORDER.filter((role) => role !== 'i' && /^#/.test(colors[role] || '')).map((role) => {
    const [red, green, blue] = colors[role].match(/[0-9a-f]{2}/gi).map((part) => `0x${part}`);
    const color = {
      'color-space': 'srgb',
      components: { alpha: '1.000', red, green, blue },
    };
    return [
      `${CATALOG}/${ROLES[role].color}.colorset/Contents.json`,
      json({ ...INFO, colors: [{ color, idiom: 'universal' }] }),
    ];
  });
}

/** Files for these icons, as [path, content]. */
export function swiftuiFiles({ set, icons, drawingsOf }) {
  const symbols = icons.flatMap((icon) => {
    const { sizes, text } = drawingsOf(icon);
    return Object.entries(STATES)
      .filter(([state]) => sizes[state])
      .flatMap(([state, suffix]) => [
        ...symbolFiles(icon.name + suffix, textVariants(text[state], set.text), icon.mirrorInRtl),
        ...set.sizes.flatMap((size) =>
          symbolFiles(
            `${icon.name}.${size}${suffix}`,
            sizeVariant(sizes[state][size]),
            icon.mirrorInRtl,
          ),
        ),
      ]);
  });
  return [
    ['TerziconIcon.swift', VIEW],
    [`${CATALOG}/Contents.json`, json(INFO)],
    ...colorFiles(set.colors),
    ...symbols,
  ];
}
