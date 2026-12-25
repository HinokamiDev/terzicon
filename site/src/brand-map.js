// The opening of the home page: the screen is a map of brands. From left to right the corners get
// rounder, from top to bottom the line gets heavier. Every point is a set that the command can build.
import {
  FIRST_SECTOR,
  adjust,
  drawOnPage,
  mix,
  presetBrand,
  settingsOf,
  styleFor,
} from './look.js';

export const RANGE = { corner: [0, 3.6], weight: [1.2, 2.9] };

/** The four ends of the map. Between them everything is blended, so words stay readable everywhere. */
const ENDS = [
  { at: [0, 0], paper: '#F3ECDF', ink: '#1B1B19', accent: '#C2411F' },
  { at: [1, 0], paper: '#FF9FBF', ink: '#47082A', accent: '#B0134F' },
  { at: [0, 1], paper: '#FFD81F', ink: '#14130C', accent: '#D92B12' },
  { at: [1, 1], paper: '#FF8142', ink: '#3F1003', accent: '#9C1206' },
];

/** The ends in the order of `mapEnds` in i18n.js. */
export const corners = ENDS.map(({ at }) => at);

/** The large icon, one after another, and the row below it. The large ones change at every point. */
export const PICTURES = ['camera', 'home', 'message', 'briefcase', 'video', 'price', 'email'];
export const ROW = ['search', 'cart', 'favorite', 'account', 'home', 'settings', 'lock'];

const between = ([from, to], share) => from + (to - from) * share;
const shareOf = ([from, to], value) => Math.min(1, Math.max(0, (value - from) / (to - from)));

/** Settings at a point of the map, rounded the way the command takes them. */
export function settingsAt(x, y) {
  const blend = (key) => {
    const [a, b, c, d] = ENDS.map((end) => end[key]);
    return mix(mix(a, b, x), mix(c, d, x), y).toUpperCase();
  };
  return {
    paper: blend('paper'),
    ink: blend('ink'),
    accent: blend('accent'),
    corner: +between(RANGE.corner, x).toFixed(1),
    weight: +between(RANGE.weight, y).toFixed(2),
  };
}

export const placeOf = ({ radius, weight }) => [
  shareOf(RANGE.corner, radius),
  shareOf(RANGE.weight, weight),
];

const { paper: _paper, ...START } = settingsAt(0.3, 0.35);
const base = presetBrand(FIRST_SECTOR);

/** The brand at a point of the map. */
export function brandAt(x, y) {
  const { paper, ...settings } = settingsAt(x, y);
  return { ...adjust(base, settings), background: paper };
}

/** What the map shows for a brand: the same colors as the pages below it, in the light or dark view. */
export function lookOf(brand, picture, theme = 'light') {
  const [x] = placeOf(brand);
  const draw = (name, width) => drawOnPage(brand, name, { state: 'two-tone', width });
  return {
    settings: settingsOf(brand),
    style: {
      ...styleFor(brand, theme),
      '--heading-width': `${Math.round(between([92, 112], x))}%`,
    },
    picture: draw(picture, 100),
    row: ROW.map((name) => draw(name, 36)),
  };
}
export const start = { x: 0.3, y: 0.35, settings: START };
