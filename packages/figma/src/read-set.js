// Turns the files of a set into what the plugin needs. A set keeps every drawing with the names of its
// colors in sprite.svg, so that one file is enough and no color has to be guessed.
import { BASE_BRAND } from '../../draw/brand.js';
import { fileName } from '../../terzicon/src/set/svg-file.js';
import { ROLES, STATES, TWO_TONE } from './names.js';

export const SET_FILES = [
  'icons.json',
  'search.json',
  'sprite.svg',
  'display.json',
  'two-tone.json',
];

const NO_WORDS = { en: [], tr: [] };

/** { "cart-selected-16": [["ink", "M…"]] } */
function readSprite(sprite) {
  const drawings = {};
  for (const [, id, content] of sprite.matchAll(/<symbol id="([^"]+)"[^>]*>(.*?)<\/symbol>/gs)) {
    const shapes = content.matchAll(/fill="var\(--terzicon-([a-z]+),[^"]*" d="([^"]+)"/g);
    drawings[id] = [...shapes].map(([, role, data]) => [role, data]);
  }
  return drawings;
}

/** The drawings are on a 24 unit grid, a layer has real pixels. */
const scalePath = (data, factor) =>
  factor === 1
    ? data
    : data.replace(/-?\d*\.?\d+/g, (number) => String(+(number * factor).toFixed(4)));

/**
 * In code `CartBag` always means the bag, whatever drawing a brand prefers for `Cart`. In one file the
 * two are the same picture, so only `Cart` stays, and it can be found by the words of both.
 */
function withoutTwins(icons, drawings) {
  const picture = (icon, name) =>
    JSON.stringify([
      icon.states,
      Object.entries(drawings)
        .filter(([id]) => id === name || id.startsWith(`${name}-`))
        .map(([id, shapes]) => [id.slice(name.length), shapes])
        .filter(([rest]) => /^(-(selected|badge|half|\d+))*$/.test(rest))
        .sort(([a], [b]) => (a < b ? -1 : 1)),
    ]);
  const byName = new Map(icons.map((icon) => [icon.name, icon]));
  const isTwin = (icon) => {
    const main = byName.get(icon.variantOf);
    return main && picture(icon, icon.name) === picture(main, main.name);
  };
  const twins = icons.filter(isTwin);
  return icons
    .filter((icon) => !twins.includes(icon))
    .map((icon) => {
      const own = twins.filter(({ variantOf }) => variantOf === icon.name);
      const join = (language) => [
        ...icon.words[language],
        ...own.flatMap(({ words }) => words[language]),
      ];
      return own.length ? { ...icon, words: { en: join('en'), tr: join('tr') } } : icon;
    });
}

/**
 * @param {object} files  contents of SET_FILES by name
 * @returns {object} icons.json and search.json together, with `drawings` and with `colors` by name
 */
export function readSet(files) {
  const { colors, ...set } = JSON.parse(files['icons.json']);
  const { phrases, ...search } = JSON.parse(files['search.json']);
  const drawings = readSprite(files['sprite.svg']);
  const large = JSON.parse(files['display.json'] || '{}');
  const twoTones = JSON.parse(files['two-tone.json'] || '{}');
  const used = new Set(Object.values(drawings).flatMap((shapes) => shapes.map(([role]) => role)));
  const valueOf = (role) => {
    const value = colors[role[0]];
    // The plain set takes the color of the text around it. Figma does not know that, so it gets ink.
    return !value || value === 'currentColor' ? BASE_BRAND.ink : value;
  };
  return {
    ...set,
    ...search,
    icons: withoutTwins(
      set.icons.map((icon) => ({ ...icon, phrases: phrases[icon.name] || NO_WORDS })),
      drawings,
    ),
    drawings,
    large,
    twoTones,
    colors: Object.fromEntries(
      ROLES.filter((role) => used.has(role) || (role === 'accent' && colors.a !== colors.i)).map(
        (role) => [role, valueOf(role)],
      ),
    ),
  };
}

export const statesOf = (icon) =>
  Object.keys(STATES).filter((state) => state === 'default' || icon.states.includes(state));

/** Only a brand with a second color has something to paint with. */
export const hasTwoTones = (set) =>
  Boolean(set.colors.accent && set.colors.accent !== set.colors.ink);

const withNames = (shapes) =>
  shapes?.map(([letter, data]) => [ROLES.find((role) => role[0] === letter), data]);

/** In two colors an icon of one piece looks as it always does. */
export const drawingOf = (set, icon, state, size) =>
  state === TWO_TONE
    ? withNames(set.twoTones[icon.name]?.[size]) || drawingOf(set, icon, 'default', size)
    : set.drawings[fileName(icon.name, state, size)];

/** The drawing with a lighter line, for pictures. @returns {[string, string][] | undefined} */
export const largeDrawingOf = (set, icon, state) =>
  state === TWO_TONE
    ? withNames(set.twoTones[icon.name]?.[set.display]) || largeDrawingOf(set, icon, 'default')
    : withNames(set.large[fileName(icon.name, state)]);

/** Words that Figma's own search looks through: both languages, then the names in other sets. */
function describe(set, { name, title, words }) {
  const others = Object.keys(set.aliases).filter((alias) => set.aliases[alias] === name);
  return [
    ...['en', 'tr'].map((language) => [title[language], ...words[language]].join(', ')),
    others.join(', '),
  ]
    .filter(Boolean)
    .join('\n');
}

/** Everything the plugin has to know to draw one icon as a component. */
export function forFigma(set, icon) {
  return {
    name: icon.name,
    component: icon.component,
    title: icon.title.en,
    topic: icon.topic,
    description: describe(set, icon),
    variants: statesOf(icon).flatMap((state) =>
      set.sizes.map((size) => ({
        state,
        size,
        shapes: drawingOf(set, icon, state, size).map(([role, data]) => [
          role,
          scalePath(data, size / 24),
        ]),
      })),
    ),
  };
}
