// Turns a brand into what the site shows. The server draws the first view with these functions and
// the browser goes on with the same ones.
import library from 'virtual:drawings';
import {
  BASE_BRAND,
  applyOverrides,
  completeBrand,
  textMetrics,
} from '../../packages/draw/brand.js';
import { FACE_SIGNS, INSIDE, fitOf, suits } from '../../packages/draw/combine.js';
import { render } from '../../packages/draw/render.js';
import { belongsTo, sectors } from '../../packages/terzicon/data/sectors.js';
import { contrast } from '../../packages/terzicon/src/measure/color.js';
import { visibleOn } from '../../packages/terzicon/src/measure/nearest-tone.js';
import { exampleBrands } from './example-brands.js';
import { commandParts, sectorName, texts } from './i18n.js';

/** The typeface of this site, measured the way the command measures yours. */
const ARCHIVO = {
  family: 'Archivo',
  capHeight: 0.688,
  menuWeight: 500,
  stems: { 500: 0.104, 600: 0.122, 700: 0.1388, 800: 0.164 },
};

/** What a sector looks like before someone types an address. `icon` stands for the sector. */
export const presets = {
  shopping: {
    icon: 'cart',
    ink: '#1E3554',
    accent: '#D2502B',
    radius: 3.6,
    roundCaps: true,
    awning: 'scalloped',
    weight: 2.3,
  },
  cosmetics: {
    icon: 'mascara',
    ink: '#2E1522',
    accent: '#A8195A',
    radius: 2.9,
    contrast: 0.6,
    roundDots: true,
    awning: 'scalloped',
    weight: 2.2,
  },
  fashion: { icon: 'dress', ink: '#161513', accent: '#7B5636', radius: 0, weight: 1.35 },
  baby: {
    icon: 'stroller',
    ink: '#1E3554',
    accent: '#D2502B',
    radius: 3.6,
    roundCaps: true,
    awning: 'scalloped',
    weight: 2.3,
  },
  electronics: { icon: 'mobile-phone', ink: '#101B47', accent: '#2A55E0', radius: 1, weight: 2.1 },
  books: {
    icon: 'book',
    ink: '#2B1D17',
    accent: '#A82A1D',
    radius: 0.6,
    contrast: 0.6,
    weight: 2,
  },
  home: { icon: 'coffee', ink: '#1F3029', accent: '#23754F', radius: 1.8, weight: 1.8 },
  automotive: {
    icon: 'car',
    ink: '#FFFFFF',
    accent: '#FF7A2E',
    background: '#16191D',
    radius: 0.8,
    roundDots: true,
    weight: 2,
  },
  logistics: { icon: 'van', ink: '#15263A', accent: '#A86000', radius: 1.4, weight: 2.6 },
  finance: {
    icon: 'card',
    ink: '#0F2540',
    accent: '#08706B',
    radius: 1.7,
    roundCaps: true,
    weight: 1.7,
  },
  travel: {
    icon: 'plane',
    ink: '#123047',
    accent: '#C2452D',
    radius: 2.6,
    roundCaps: true,
    weight: 2,
  },
  food: {
    icon: 'restaurant',
    ink: '#2A1B12',
    accent: '#B23A12',
    radius: 3.2,
    roundDots: true,
    awning: 'scalloped',
    weight: 2.4,
  },
  health: {
    icon: 'checkup',
    ink: '#0E3440',
    accent: '#0B7480',
    radius: 2.2,
    roundCaps: true,
    weight: 1.9,
  },
  software: { icon: 'code', ink: '#1B1830', accent: '#5A3FD6', radius: 1.2, weight: 1.8 },
};

export const FIRST_SECTOR = 'shopping';

/** The first choice among the brands is the look of this site. */
export const OWN_LOOK = 'terzicon';

export function presetBrand(sector) {
  const { icon: _icon, ...preset } = presets[sector];
  return completeBrand({
    awning: 'flat',
    squareHub: !preset.radius,
    typeface: ARCHIVO,
    ...preset,
  });
}

/** The four settings that a person can change. */
export const settingsOf = (brand) => ({
  corner: brand.radius,
  weight: brand.weight,
  ink: brand.ink.toUpperCase(),
  accent: (brand.accent || brand.ink).toUpperCase(),
});

export const adjust = (brand, overrides) => completeBrand(applyOverrides(brand, overrides));

export const statesOf = (name) => library.statesOf(name);
const hasState = (name, state) => statesOf(name).includes(state);
const orDefault = (name, state) => (hasState(name, state) ? state : 'default');

/** An icon in the colors of its brand, for places that cannot read CSS variables. */
export const drawIcon = (brand, name, { state = 'default', width = 42 } = {}) =>
  render(library, name, brand, { state: orDefault(name, state), width });

/** An icon in both colors of its brand. */
export const drawTwoTone = (brand, name, width) =>
  render(library, name, brand, { state: 'two-tone', width });

/**
 * An icon for a page. Its colors are CSS variables, so that a new color or the dark view does not
 * need a new drawing. `size` picks the drawing, `width` is how large it appears.
 */
export function drawOnPage(brand, name, { state, size = 24, textWeight, width = 24 } = {}) {
  const svg = render(library, name, textWeight ? { ...brand, typeface: ARCHIVO } : brand, {
    state: stateFor(name, state),
    size,
    textWeight,
    width,
  });
  return svg
    .replaceAll(brand.ink, 'var(--icon-ink)')
    .replaceAll(brand.accent || brand.ink, 'var(--icon-accent)');
}

/** The selected state, or the plain drawing in the accent color for icons without one. */
function drawInAccent(brand, name) {
  if (hasState(name, 'selected')) return drawOnPage(brand, name, { state: 'selected', width: 42 });
  return drawOnPage(brand, name, { width: 42 }).replaceAll('--icon-ink', '--icon-accent');
}

export const TEXT_WEIGHTS = [500, 600, 700];
/** Two colors are a way to paint any icon, so they are not in the list of its states. */
const stateFor = (name, state = 'default') =>
  state === 'two-tone' ? state : orDefault(name, state);
const forText = (brand, textWeight) => (textWeight ? { ...brand, typeface: ARCHIVO } : brand);

/** An icon in the exact colors of its brand, on the paper of the brand: what a copy looks like. */
export const drawExactly = (brand, name, { state, size = 24, textWeight, width = 24 } = {}) =>
  render(library, name, forText(brand, textWeight), {
    state: stateFor(name, state),
    size,
    textWeight,
    width,
  });

/** The drawing that a brand uses for a name: "cart" is "cart-bag" for one and "cart-wheels" for another. */
export const drawingFor = (brand, name) => library.resolve(name, brand).name;

/** Signs in the order of the icon page: what people ask for most comes first. */
export const SIGN_ORDER = [
  ...['off', 'plus', 'minus', 'check', 'cross', 'lock', 'search', 'clock', 'alert', 'heart'],
  ...['pencil', 'arrow', 'down', 'swap', 'incoming', 'outgoing', 'truck'],
];

/** Whether a drawing can take signs at all. Logos cannot, and neither can an icon that has one. */
export function takesSigns(name) {
  const { mark, stands, options } = library.get(name);
  return !mark && !stands && !options.logo;
}
export function signsOf(name) {
  if (!takesSigns(name)) return [];
  // A bell that is off and one that is canceled are the same drawing. It is there once.
  const drawings = new Set();
  return SIGN_ORDER.filter((sign) => {
    if (!suits(name, sign)) return false;
    const { drawing } = combination(name, sign);
    return !drawings.has(drawing) && drawings.add(drawing);
  });
}
export const hasFaceFor = (name, sign) => !!fitOf(name).face && FACE_SIGNS.includes(sign);

/** An icon with a sign: the name of its drawing, and how to ask for it. */
export function combination(name, sign, isInside) {
  const spelled = `${name}+${sign}${isInside ? `+${INSIDE}` : ''}`;
  const { name: drawing, combined } = library.get(spelled);
  return { spelled: combined ? spelled : drawing, drawing };
}

/** On the wall, icons of the chosen sector stand out in the accent color. */
export const drawOnWall = (brand, name, isOwn) =>
  isOwn ? drawInAccent(brand, name) : drawOnPage(brand, name, { width: 42 });

/** What every site needs, in this order, when nobody has said which sector it is. */
const COMMON = ['search', 'home', 'account', 'menu', 'notification', 'settings', 'location'];

/** An icon that comes with one sector and not with every set. The icon list counts the same ones. */
export const isOwnOf = (icon, sector) =>
  icon.sectors.includes(sector) && !icon.sectors.includes('core');

/** Names in a set for one sector, its own icons first: [name, isOwn] */
export function iconsForSector(icons, sector) {
  const inside = icons.filter((icon) => belongsTo(icon.sectors, sector ? [sector] : []));
  const place = new Map((sector ? sectors[sector].order : COMMON).map((name, i) => [name, i]));
  const inOrder = (list) =>
    list
      .map(({ name }) => name)
      .sort((a, b) => (place.get(a) ?? Infinity) - (place.get(b) ?? Infinity) || 0);
  const own = inside.filter((icon) => sector && isOwnOf(icon, sector));
  const rest = inside.filter((icon) => !own.includes(icon));
  return [
    ...inOrder(own).map((name) => [name, true]),
    ...inOrder(rest).map((name) => [name, false]),
  ];
}

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** Moves a color toward another one; `share` 0 is the first color, 1 the second. */
export function mix(from, to, share) {
  const [a, b] = [channels(from), channels(to)];
  const part = (v, i) => Math.round(v + (b[i] - v) * share);
  return `#${a.map((v, i) => part(v, i).toString(16).padStart(2, '0')).join('')}`;
}

/** The color, moved toward `strong` only as far as it needs to stand out from the background. */
function readable(color, strong, background, wanted) {
  for (let share = 0; share < 1; share += 0.04) {
    const candidate = mix(color, strong, share);
    if (contrast(candidate, background) >= wanted) return candidate;
  }
  return strong;
}

export const WHITE = '#ffffff';
const BLACK = '#000000';
const strongestOn = (background) =>
  contrast(WHITE, background) > contrast(BLACK, background) ? WHITE : BLACK;

export const paperOf = (brand) => brand.background || WHITE;
/** Some brands have a dark site of their own. */
export const isDark = (brand) => strongestOn(paperOf(brand)) === WHITE;

/** The paper under an icon in a color that its brand did not choose, such as the own color of a logo. */
export const paperFor = (brand) => {
  const paper = paperOf(brand);
  return contrast(brand.ink, paper) < 1.8 ? strongestOn(brand.ink) : paper;
};

/** The line color for words on the paper of the brand: darker or lighter if it has to be. */
export const wordColor = (brand) =>
  readable(brand.ink, strongestOn(paperOf(brand)), paperOf(brand), 4.7);

/** How hard the line color is to see where the brand uses it. */
export const inkContrast = (brand) => contrast(brand.ink, paperOf(brand));

/** Paper, line and accent of a brand in the light or the dark view of this site. */
function colorsIn(theme, brand) {
  const { ink } = brand;
  const accent = brand.accent || ink;
  if ((theme === 'dark') === isDark(brand)) return { paper: paperOf(brand), ink, accent };
  const paper = theme === 'dark' ? mix('#101214', ink, 0.07) : WHITE;
  const strong = strongestOn(paper);
  const base = theme === 'dark' ? ink : brand.background;
  return {
    paper,
    ink: readable(base, strong, paper, 13),
    accent: brand.accent ? readable(accent, strong, paper, 4.6) : readable(base, strong, paper, 13),
  };
}

/**
 * CSS variables that dress the whole site in a brand. Icons get the exact colors, as
 * long as they can be seen. Words, buttons and lines get the nearest color that is easy to read, whatever a person picks.
 */
export function styleFor(brand, theme) {
  const { paper, ink: iconInk, accent } = colorsIn(theme, brand);
  const strong = strongestOn(paper);
  const ink = readable(iconInk, strong, paper, 7.5);
  const surface = mix(paper, ink, 0.05);
  const boldness = Math.min(1, Math.max(0, (brand.weight - 1.3) / 1.5));
  return {
    '--paper': paper,
    '--surface': surface,
    '--ink': ink,
    '--muted': readable(mix(ink, paper, 0.26), strong, surface, 4.7),
    '--line': readable(mix(ink, paper, 0.5), strong, surface, 3.1),
    '--hairline': mix(paper, ink, 0.16),
    '--accent-text': readable(accent, strong, surface, 4.7),
    '--icon-ink': iconInk,
    '--icon-accent': visibleOn(accent, paper),
    '--corner': `${(brand.radius * 4).toFixed(1)}px`,
    '--heading-weight': Math.round(500 + boldness * 300),
  };
}

export const stylesFor = (brand) => ({
  light: styleFor(brand, 'light'),
  dark: styleFor(brand, 'dark'),
});

export const styleText = (brand, theme) =>
  Object.entries(styleFor(brand, theme))
    .map(([name, value]) => `${name}:${value}`)
    .join(';');

/** The icons that everybody has: an even, thin line and the drawings that most sets share. */
const EVERYONES = completeBrand({
  ...BASE_BRAND,
  weight: 1.5,
  radius: 1.2,
  awning: 'flat',
  variants: { cart: 'wheels' },
});

/** A brand between the plain set and a real one. An icon is a function, so there is one for every step. */
function between(brand, share) {
  if (share >= 1) return brand;
  const blend = (from, to) => from + (to - from) * share;
  const radius = blend(EVERYONES.radius, brand.radius);
  const contrasted = blend(1, brand.contrast || 1);
  const nearest = share < 0.5 ? EVERYONES : brand;
  return {
    ...brand,
    accent: mix(brand.ink, brand.accent || brand.ink, share),
    weight: blend(EVERYONES.weight, brand.weight),
    radius,
    sharp: radius < 0.04,
    squareHub: radius < 0.04,
    contrast: contrasted > 0.97 ? undefined : contrasted,
    corners: nearest.corners,
    roundCaps: nearest.roundCaps,
    roundDots: nearest.roundDots,
    awning: nearest.awning,
    variants: nearest.variants,
    secondary: nearest.secondary,
    tint: nearest.tint,
  };
}

/** The color of words and icons on a filled button. */
export const readableOn = (background) =>
  contrast(WHITE, background) >= 3 ? WHITE : strongestOn(background); // the words are large and bold

/** An icon of the shop page while the thread passes over it: `share` 0 is everybody's, 1 the brand's. */
export function drawStitched(brand, name, { width, state }, share) {
  const look = between(brand, share);
  if (state === 'text') {
    const color = readableOn(brand.accent || brand.ink);
    const onButton = { ...look, ink: color, accent: color };
    return drawExactly(onButton, name, share < 0.5 ? { width } : { textWeight: 600, width });
  }
  // The plain set marks a favorite with a line only; the brand fills it.
  const isPlain = state === 'selected' && share < 0.5;
  return drawExactly(look, name, { state: isPlain ? 'default' : state, width });
}

/** The shop of the tab, without the empty edge that an icon has: a tab has little room. */
export const tabIcon = (brand) =>
  drawIcon(brand, 'store', { state: 'selected', width: 32 }).replace(
    'viewBox="0 0 24 24"',
    'viewBox="1 1 22 22"',
  );
export const favicon = (brand) => `data:image/svg+xml,${encodeURIComponent(tabIcon(brand))}`;

export function describeSet(names, language) {
  const own = names.filter(([, isOwn]) => isOwn).length;
  return texts[language].setSize(own, names.length);
}

export const drawSectorIcon = (brand, key) => drawOnPage(brand, presets[key].icon, { width: 22 });

export const drawSectorOptions = (brand, chosen, language) =>
  Object.keys(presets)
    .map(
      (key) =>
        `<label for="sector-${key}"><input type="radio" name="sector" id="sector-${key}" value="${key}"${key === chosen ? ' checked' : ''}><i>${drawSectorIcon(brand, key)}</i>${sectorName(key, language)}</label>`,
    )
    .join('');

/** The same icon in every brand, next to the name of the brand as its own site writes it. */
export function drawBrandOptions(language) {
  const option = (key, name, css, brand) =>
    `<label for="brand-${key}" style="background:${paperOf(brand)};color:${brand.ink}"><input type="radio" name="brand" id="brand-${key}" value="${key}"${key === OWN_LOOK ? ' checked' : ''}><i>${drawIcon(brand, 'cart', { width: 28 })}</i><b style="font:${css.replaceAll('"', "'")}" lang="${language}">${name}</b></label>`;
  return [
    option(OWN_LOOK, 'Terzicon', '700 1.2em Archivo, system-ui', presetBrand(FIRST_SECTOR)),
    ...Object.entries(exampleBrands).map(([key, { name, css, look }]) =>
      option(key, name, css.name.replace(/[\d.]+em/, '1.2em'), look),
    ),
  ].join('');
}

export const writeCommand = (site, sector, language, overrides) =>
  commandParts(site, sector, overrides, language)
    .map((part) => `<span>${part.replace(/[<>&]/g, '')}</span>`)
    .join(' ');

export const textSize = (fontWeight) => textMetrics(ARCHIVO, fontWeight);

/**
 * The SVG that the copy button gives: exactly the icon in the colors of the brand, as filled paths.
 * Next to text its size and place follow the font size.
 */
export function svgToCopy(brand, name, flatten, { state, size = 24, textWeight } = {}) {
  const hasSign = !!library.shapesOf(name, brand).sign;
  const drawn = render(library, name, forText(brand, textWeight), {
    state: stateFor(name, state),
    size,
    textWeight,
  });
  const paths = flatten(drawn, { hasSign }).map(([color, d]) => `<path fill="${color}" d="${d}"/>`);
  const { em, align } = textWeight ? textSize(textWeight) : {};
  const measures = textWeight
    ? `width="${em}em" height="${em}em" viewBox="0 0 24 24" style="vertical-align:${align}em"`
    : `width="${size}" height="${size}" viewBox="0 0 24 24"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" ${measures}>${paths.join('')}</svg>`;
}

// Masks have ids. The ones from the server must not collide with the ones the browser makes.
export const forServer = (html) => html.replaceAll('id="c', 'id="s').replaceAll('url(#c', 'url(#s');
