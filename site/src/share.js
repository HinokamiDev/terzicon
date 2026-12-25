// A brand in a link: /?brand=harbor&corner=2 or /?brand=example.com&ink=14161A. Everything in a link
// may come from a stranger and ends up in a command that people run, so only known names, hex colors,
// numbers inside their limits and plain host names get through.
import { exampleBrands } from './example-brands.js';
import {
  FIRST_SECTOR,
  OWN_LOOK,
  adjust,
  isDark,
  presetBrand,
  presets,
  settingsOf,
  stylesFor,
} from './look.js';
import { readBrand, saveBrand } from './saved-brand.js';

const HOST = /^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z][a-z0-9-]*[a-z0-9]$/;
const COLOR = /^[0-9a-f]{6}$/i;
const LIMITS = { corner: [0, 3.6], weight: [1.2, 2.9], contrast: [0.5, 1] };

/** What is kept in the browser: the state and everything that can be worked out from it. */
export function complete(state) {
  const brand = adjust(state.base, state.overrides);
  return {
    ...state,
    brand,
    styles: stylesFor(brand),
    isDark: isDark(brand),
    hasPaper: Boolean(brand.background),
  };
}

function writtenOut(brand) {
  const { accent, ...settings } = settingsOf(brand);
  return brand.accent && accent !== settings.ink ? { ...settings, accent } : settings;
}

/** What the command has to say about a look. Only a real site can be measured, the rest is written out. */
export const commandSettings = ({ site, example, base, overrides, isShared }) =>
  isShared || (!site && exampleBrands[example]) ? writtenOut(adjust(base, overrides)) : overrides;

export function linkParams({ site, example, sector, overrides, brand }) {
  const params = new URLSearchParams({ brand: site || example });
  if (sector) params.set('sector', sector);
  // A measured look exists only in this browser, so all of it goes into the link.
  const settings = site
    ? { ink: brand.ink, accent: brand.accent, corner: brand.radius, weight: brand.weight }
    : overrides;
  for (const [key, value] of Object.entries(settings)) {
    if (value !== undefined) params.set(key, String(value).replace('#', ''));
  }
  if (site && brand.contrast) params.set('contrast', brand.contrast);
  if (site && brand.background) params.set('paper', brand.background.replace('#', ''));
  return params;
}

function readSettings(params) {
  const settings = {};
  for (const key of ['ink', 'accent']) {
    if (COLOR.test(params.get(key))) settings[key] = `#${params.get(key).toUpperCase()}`;
  }
  for (const [key, [from, to]] of Object.entries(LIMITS)) {
    const value = params.has(key) ? Number(params.get(key)) : NaN;
    if (value >= from && value <= to) settings[key] = value;
  }
  return settings;
}

/** @returns {object | null} the same shape as in saved-brand.js */
export function brandFromLink(params) {
  const name = params.get('brand') || '';
  const wanted = Object.hasOwn(presets, params.get('sector')) ? params.get('sector') : null;
  const { contrast, ...overrides } = readSettings(params);
  if (name === OWN_LOOK || Object.hasOwn(exampleBrands, name)) {
    const example = exampleBrands[name];
    const sector = wanted || example?.sector || FIRST_SECTOR;
    const reasons = { ...example?.reasons };
    for (const key of Object.keys(overrides)) delete reasons[key];
    const base = example?.look || presetBrand(FIRST_SECTOR);
    return complete({ site: null, example: name, sector, base, overrides, reasons });
  }
  if (!HOST.test(name) || !overrides.ink) return null;
  const paper = params.get('paper');
  const plain = {
    ...presetBrand(FIRST_SECTOR),
    accent: undefined,
    contrast,
    background: COLOR.test(paper) ? `#${paper.toUpperCase()}` : undefined,
  };
  const base = adjust(plain, overrides);
  // The look comes from the link and not from a measurement here, so the command has to carry it.
  const rest = { overrides: {}, reasons: {}, isShared: true };
  return complete({ site: name, example: null, sector: wanted, base, ...rest });
}

/** The brand in the address of this page, or the one from an earlier visit. */
export function currentBrand() {
  const params = new URLSearchParams(location.search);
  const linked = params.has('brand') && brandFromLink(params);
  if (!linked) return readBrand();
  saveBrand(linked);
  window.terzicon.dress(linked);
  // From here on the visitor may change it, so the address stops saying what it is.
  const keys = ['brand', 'ink', 'accent', 'corner', 'weight', 'contrast', 'paper'];
  if (!document.querySelector('#filter')) keys.push('sector');
  for (const key of keys) params.delete(key);
  history.replaceState(null, '', params.size ? `?${params}` : location.pathname);
  return linked;
}
