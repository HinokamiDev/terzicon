// What the components of every framework share: which drawing to show, in which colors, and how it is
// read aloud. Copied into the set, next to the drawings.
import { colors, text } from './brand.js';

export const SVG = {
  xmlns: 'http://www.w3.org/2000/svg',
  viewBox: '0 0 24 24',
  focusable: 'false',
};

/** Size and place of an icon next to text. They follow the font size. */
export const textStyle = {
  width: `${text.em}em`,
  height: `${text.em}em`,
  verticalAlign: `${text.align}em`,
  flex: 'none',
};

/** An icon with a name is read aloud, an icon without one is decoration. */
export function accessibility(title, attributes) {
  if (title) return { role: 'img', 'aria-label': title };
  if (attributes['aria-label'] || attributes['aria-labelledby']) return { role: 'img' };
  return { 'aria-hidden': 'true' };
}

function pickState(states, { selected, badge, half }) {
  if (half && states.half) return 'half';
  if (selected && states.selected) {
    return badge && states['selected-badge'] ? 'selected-badge' : 'selected';
  }
  return badge && states.badge ? 'badge' : 'default';
}

const nearest = (list, wanted) =>
  list.reduce((best, n) => (Math.abs(n - wanted) < Math.abs(best - wanted) ? n : best));

const withColors = (paths) =>
  paths.map(([color, d]) => ({ d, stroke: 'none', fill: colors[color] }));

/**
 * An icon that stands alone, as a list of layers. Up to 17 px it uses the drawing for 16, up to 21 px
 * the one for 20. With `animate` there are two layers, and terzicon.css moves from one to the other.
 */
export function iconLayers({ states }, { size = 24, selected, badge, half, animate }) {
  const pixels = parseFloat(size);
  const drawn = String(size).endsWith('em') || pixels > 21 ? 24 : pixels > 17 ? 20 : 16;
  const paths = (wanted) => withColors(states[pickState(states, wanted)][drawn]);
  if (!animate || !states.selected || half) return [{ paths: paths({ selected, badge, half }) }];
  const layer = (name, shown, wanted) => ({
    name,
    attributes: { opacity: shown ? 1 : 0, 'data-selected': String(!!selected) },
    paths: paths(wanted),
  });
  return [
    layer('terzicon-under', !selected, { badge }),
    layer('terzicon-fill', selected, { selected: true, badge }),
  ];
}

/** Paths of an icon next to text. `weight` is the font-weight of that text. */
export function textPaths({ states }, { weight = 400, ...wanted }) {
  const drawings = states[pickState(states, wanted)];
  return withColors(drawings[nearest(Object.keys(drawings).map(Number), weight)]);
}

/** Name of a button that only has an icon. */
export const buttonLabel = (icon, label, lang = 'en') => label || icon.label[lang] || icon.label.en;
