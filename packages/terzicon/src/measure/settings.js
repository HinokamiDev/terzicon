// Turns a raw measurement into a brand. Knows nothing about any particular brand; every decision
// comes with its reason, so that people can check it and change it.
import { textMetrics } from '../../../draw/brand.js';
import { contrast, hueDistance, luminance, toHex, vividness } from './color.js';
import { visibleOn } from './nearest-tone.js';

const byCount = (counts) =>
  Object.entries(counts || {})
    .sort((a, b) => b[1] - a[1])
    .map(([key, count]) => ({ key, count }));

/** Median of numbers that are stored as { value: how often }. */
function medianOf(counts) {
  const list = Object.entries(counts)
    .flatMap(([value, n]) => Array(n).fill(+value))
    .sort((a, b) => a - b);
  return list.length ? list[list.length >> 1] : null;
}

// Defaults of Bootstrap and browsers, then WhatsApp, Facebook and X. They say nothing about a brand.
const COMMON_COLORS = new Set([
  '#007BFF',
  '#0D6EFD',
  '#0000EE',
  '#25D366',
  '#128C7E',
  '#1877F2',
  '#3B5998',
  '#1DA1F2',
]);

function chooseInk(measured, logo) {
  const background = measured.headerBackground || 'rgb(255, 255, 255)';
  const dark = luminance(background) < 0.18;
  const candidates = [...byCount(measured.textColors), ...byCount(measured.iconColors)]
    .map(({ key }) => key)
    .filter((color) => contrast(color, background) > 4 && vividness(color) < 0.55);
  const readable = candidates.find((color) => contrast(color, background) >= 7);
  const found = readable || candidates[0];
  let ink = toHex(found || (dark ? '#FFFFFF' : '#1A1A1A'));
  if (ink === '#000000') {
    // Pure black is often a default. The logo may know the real, slightly warmer black.
    const inLogo = logo?.colors.find(
      ({ share, color }) =>
        share > 0.5 &&
        vividness(color) < 0.4 &&
        luminance(color) < 0.06 &&
        contrast(color, background) > 7,
    );
    if (inLogo) ink = toHex(inLogo.color);
  }
  return { ink, isFound: !!found, background: dark ? toHex(background) : undefined };
}

/** The one vivid color of the site's icon. An icon in several colors, such as a rainbow, has none. */
function mainIconColor(shares = []) {
  const vivid = shares.filter(({ share, color }) => share > 0.05 && vividness(color) > 0.45);
  if (!vivid.length || vivid.some(({ color }) => hueDistance(color, vivid[0].color) > 40)) {
    return null;
  }
  const total = vivid.reduce((sum, { share }) => sum + share, 0);
  return total >= 0.15 ? vivid[0].color : null;
}

function chooseAccent(measured, logo) {
  const vivid = (counts, least) =>
    byCount(counts).filter(({ key }) => vividness(key) > least && !COMMON_COLORS.has(toHex(key)));
  const logoColors = logo?.colors || [];
  const strong = logoColors.filter(({ share, color }) => share > 0.06 && vividness(color) > 0.45);
  const traces = logoColors.filter(({ share, color }) => share >= 0.01 && vividness(color) > 0.6);
  const icon = mainIconColor(measured.iconColorShares);
  const buttons = vivid(measured.buttonColors, 0.45);
  const areas = vivid(measured.areaColors, 0.55);
  const sameHue = (a, b) => hueDistance(a, b) < 24;
  const inLogo = ({ key }) => traces.some(({ color }) => sameHue(color, key));
  const inIcon = ({ key }) => !!icon && sameHue(icon, key);

  // The best evidence is a color that the brand signs with, in its logo or its icon, and also uses on
  // the page. The page knows the exact shade. A colored area alone is often just an advertisement.
  const candidates = [
    ['logo', buttons.find(inLogo)?.key],
    ['icon', buttons.find(inIcon)?.key],
    ['logo', areas.find(({ key }) => strong[0] && sameHue(strong[0].color, key))?.key],
    ['logo', areas.find(inLogo)?.key],
    ['icon', areas.find(inIcon)?.key],
    ['logo', strong[0]?.color || traces[0]?.color],
    ['icon', icon],
    ['button', buttons.find(({ count }) => count > 1)?.key],
  ];
  const [source, accent] = candidates.find(([, color]) => color) || [];
  if (!accent) {
    const doubt = buttons[0] || areas[0];
    return { doubt: doubt && toHex(doubt.key) };
  }
  const other = strong.length > 1 && strong.find(({ color }) => hueDistance(color, accent) > 40);
  return { accent: toHex(accent), source, secondary: other ? toHex(other.color) : undefined };
}

const total = (counts) => Object.values(counts || {}).reduce((sum, n) => sum + n, 0);
const firstOf = (counts) => {
  const first = {};
  for (const [corners, n] of Object.entries(counts || {})) {
    const [radius] = corners.split(',');
    first[radius] = (first[radius] || 0) + n;
  }
  return first;
};
const rounded = (counts) =>
  Object.fromEntries(Object.entries(counts || {}).filter(([radius]) => +radius > 0));

/** How soft the cards of the page are, or its images: share of rounded ones and their radius. */
function readSurfaces({ cardCorners, imageCorners }) {
  const counts = total(cardCorners) >= 5 ? cardCorners : imageCorners;
  const all = total(counts);
  if (!all) return null;
  return { share: total(rounded(counts)) / all, pixels: medianOf(rounded(counts)) || 0 };
}

const PILL = 0.4; // of the height; 0.5 is a half circle

function chooseCorners(measured, logo) {
  const outer = (logo?.corners || []).filter(({ turn }) => turn > 0);
  const share = outer.filter(({ roundness }) => roundness >= 0.2).length / (outer.length || 1);
  const average = outer.reduce((sum, { roundness }) => sum + roundness, 0) / (outer.length || 1);
  if (outer.length >= 6 && share > 0.75 && average > 0.26) {
    return {
      radius: 3.6,
      roundCaps: true,
      reason: { id: 'round-logo', corners: outer.length, round: Math.round(share * outer.length) },
    };
  }

  const surfaces = readSurfaces(measured);
  const button = medianOf(firstOf(measured.buttonCorners));
  const field = medianOf(firstOf(measured.fieldCorners));
  const control = button ?? field;
  const fromSurfaces = surfaces ? 0.35 * Math.sqrt(surfaces.pixels) * surfaces.share : 0;

  let wanted;
  let from;
  if (control === null) {
    wanted = fromSurfaces;
    from = fromSurfaces ? 'surfaces' : 'nothing';
  } else if (control >= PILL) {
    // Everybody has pill-shaped buttons. Between square cards they stay an exception, between round
    // ones they are the language of the brand.
    const softness = surfaces ? surfaces.share * Math.min(1, surfaces.pixels / 14) : 0.5;
    wanted = 1 + 1.9 * softness;
    from = 'pill';
  } else if (control === 0) {
    wanted = 0.5 * fromSurfaces;
    from = 'square';
  } else {
    wanted = Math.max(control * 8, 0.8 * fromSurfaces);
    from = control * 8 >= 0.8 * fromSurfaces ? 'button' : 'surfaces';
  }
  const radius = wanted <= 0.25 ? 0 : +Math.max(0.6, Math.min(2.9, wanted)).toFixed(2);
  return {
    radius,
    reason: {
      id: 'corner',
      radius: radius.toFixed(1),
      from,
      control: button === null ? 'field' : 'button',
      percent: control ? Math.round(control * 100) : undefined,
      surfaces: surfaces && {
        percent: Math.round(surfaces.share * 100),
        pixels: Math.round(surfaces.pixels),
      },
      sharpLogo: outer.length >= 6 && share < 0.35,
    },
  };
}

/** Thickness of horizontals relative to verticals, from the letters of the logo. */
function chooseContrast(logo) {
  const ratios = (logo?.parts || [])
    .filter(
      (part) =>
        part.verticalPixels > part.pixels * 0.08 &&
        part.horizontalPixels > part.pixels * 0.08 &&
        part.vertical &&
        part.horizontal,
    )
    .map((part) => part.horizontal / part.vertical)
    .sort((a, b) => a - b);
  if (!ratios.length) return {};
  const ratio = ratios[ratios.length >> 1];
  if (ratio >= 0.72) return {};
  return {
    contrast: +Math.max(0.55, ratio).toFixed(2),
    reason: { id: 'contrast', letters: ratios.length, ratio: ratio.toFixed(2) },
  };
}

/** The weight of the menu text, or a lighter one when that would choke an icon that stands alone. */
function chooseWeight(measured) {
  const { byWeight } = measured.typeface;
  const known = Object.entries(byWeight).filter(([, { stem }]) => stem > 0);
  const typeface = {
    family: measured.family,
    capHeight: byWeight[measured.menuWeight].capHeight,
    stems: Object.fromEntries(known.map(([weight, { stem }]) => [weight, stem])),
  };
  const lighter = known
    .map(([weight]) => +weight)
    .filter((weight) => weight < measured.menuWeight)
    .sort((a, b) => b - a);
  let menuWeight = measured.menuWeight;
  const tooHeavy = (weight) =>
    typeface.stems[weight] !== undefined && textMetrics(typeface, weight).weight > 2.6;
  while (tooHeavy(menuWeight) && lighter.length) menuWeight = lighter.shift();
  const reason =
    menuWeight === measured.menuWeight
      ? {
          id: 'weight',
          family: measured.family,
          weight: menuWeight,
          withoutMenu: !!measured.withoutMenu,
        }
      : { id: 'lighter-weight', weight: menuWeight, menu: measured.menuWeight };
  return { typeface: { ...typeface, menuWeight }, reason };
}

/**
 * @param {object} measured  from measure()
 * @returns {{ brand: object, reasons: object[], questions: object[] }} explain.js puts reasons and
 *   questions into words
 */
export function chooseSettings(measured) {
  const logo =
    measured.logo && !measured.logo.empty && measured.logo.thickness ? measured.logo : null;
  const reasons = [];
  const questions = [];

  const { ink, isFound, background } = chooseInk(measured, logo);
  reasons.push({ id: isFound ? 'ink' : 'default-ink', color: ink, dark: !!background });

  const { accent, source, secondary, doubt } = chooseAccent(measured, logo);
  if (accent) reasons.push({ id: 'accent', color: accent, from: source });
  // A yellow heart on white is no heart. The color of the brand stays on record as `color`.
  const paper = background || '#FFFFFF';
  const shown = accent && visibleOn(accent, paper);
  if (accent && shown !== accent) {
    reasons.push({ id: 'accent-tone', color: shown, of: accent, ratio: contrast(accent, paper) });
  }
  if (doubt) questions.push({ id: 'accent', color: doubt });
  if (secondary) questions.push({ id: 'secondary', color: secondary });

  const corners = chooseCorners(measured, logo);
  reasons.push(corners.reason);

  const strokes = chooseContrast(logo);
  if (strokes.reason) reasons.push(strokes.reason);

  const roundDots = measured.typeface.periodFill < 0.88 && !corners.roundCaps;
  if (roundDots) reasons.push({ id: 'round-dots' });

  const { typeface, reason } = chooseWeight(measured);
  reasons.push(reason);
  if (!logo) questions.push({ id: 'no-logo' });

  const brand = {
    ink,
    accent: shown,
    color: shown === accent ? undefined : accent,
    secondary,
    background,
    radius: corners.radius,
    roundCaps: !!corners.roundCaps,
    roundDots,
    contrast: strokes.contrast,
    awning: corners.roundCaps ? 'scalloped' : 'flat',
    squareHub: !corners.radius,
    typeface,
  };
  return { brand: JSON.parse(JSON.stringify(brand)), reasons, questions };
}
