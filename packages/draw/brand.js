// A brand is a plain object: colors, corners, line ends and the measurements of its typeface.
// This file turns it into the profile that icons draw with, at one size or next to one text weight.

/** Above this weight even plain bodies such as a calendar or a card start to fill up. */
export const HEAVIEST = 2.95;

/** Thinner lines fade out at 24 pixels. */
const MIN_WEIGHT = 1.2;

/** The brandless set, tuned to San Francisco. */
export const BASE_BRAND = {
  ink: '#14161a',
  weight: 2,
  radius: 1.7,
  roundCaps: true,
  typeface: {
    family: 'SF Pro',
    capHeight: 0.705,
    stems: { 300: 0.0694, 400: 0.0909, 500: 0.1127, 600: 0.1286, 700: 0.1505 },
  },
};

/**
 * How large an icon must be next to text, and how thick its lines.
 *
 * The ratios were measured on SF Symbols at medium scale: a line is 0.86 times as thick as the
 * stems of the text, a square symbol is 1.28 times as tall as a capital letter, and its center sits
 * at the middle of that letter. `stems` maps font weights to stem thickness, as a share of font size.
 */
export function textMetrics(typeface, fontWeight = 400) {
  const { capHeight, stems } = typeface;
  const known = Object.keys(stems)
    .map(Number)
    .sort((a, b) => a - b);
  const below = known.filter((w) => w <= fontWeight).pop() ?? known[0];
  const above = known.find((w) => w >= fontWeight) ?? known.at(-1);
  const share = above === below ? 0 : (fontWeight - below) / (above - below);
  const stem = stems[below] + (stems[above] - stems[below]) * share;
  const gridUnit = (1.28 * capHeight) / 19.6; // a square body is 19.6 units tall on the 24 unit grid
  return {
    weight: +((0.86 * stem) / gridUnit).toFixed(2),
    em: +(24 * gridUnit).toFixed(4),
    align: +(capHeight / 2 - 12 * gridUnit).toFixed(4),
  };
}

// In a brand with contrast the verticals get thicker and the horizontals thinner, so that the total
// amount of ink stays the same as in its text.
const balanceContrast = (contrast, weight) => +(weight / ((1 + (contrast || 1)) / 2)).toFixed(2);

/** Fills in what a brand leaves out. Without an explicit weight, icons follow the site's menu text. */
export function completeBrand(brand) {
  const complete = { ...brand, sharp: !brand.radius };
  if (complete.weight === undefined) {
    const { typeface } = brand;
    const measured = textMetrics(typeface, typeface.menuWeight).weight;
    complete.weight = balanceContrast(brand.contrast, Math.max(MIN_WEIGHT, measured));
  }
  return complete;
}

/**
 * Applies settings chosen by hand. The website and the command line both use this function, so what
 * a person sees on the site is what the command builds.
 */
export function applyOverrides(brand, { ink, accent, corner, weight } = {}) {
  const result = { ...brand };
  if (ink) result.ink = ink;
  if (accent) result.accent = accent;
  if (weight !== undefined) result.weight = +weight;
  if (corner !== undefined) {
    const radius = +corner;
    Object.assign(result, {
      radius,
      corners: undefined,
      squareHub: !radius,
      roundCaps: radius >= 3,
      awning: radius >= 2.6 ? 'scalloped' : 'flat',
    });
  }
  return result;
}

// Small sizes need thicker lines, but a thin brand must stay thinner than a heavy one. The steps land
// on quarter pixels. Dense icons never get the heaviest step.
const pick = (weight, steps) => steps.find(([limit]) => weight < limit)[1];

/** `limit` is where the white inside the icon starts to close. */
function weightAt(size, weight, maxWeight, limit) {
  const dense = maxWeight < 2.4;
  if (size >= 56) return +(weight * 0.5).toFixed(2);
  if (size >= 40) return +(weight * 0.7).toFixed(2);
  if (size <= 17) {
    return pick(weight, [
      [1.35, 1.5],
      [1.7, 1.875],
      [2.15, 2.25],
      [Infinity, dense ? 2.25 : 2.625],
    ]);
  }
  if (size <= 21) {
    const step = pick(weight, [
      [1.35, 1.5],
      [1.7, 1.8],
      [2.15, 2.1],
      [2.6, 2.4],
      [Infinity, 2.7],
    ]);
    return step <= 2.1 ? step : [2.7, 2.4, 2.1].find((one) => one <= step && one <= limit) || 2.1;
  }
  return Math.min(weight, limit);
}

/** Profile for an icon that stands alone. */
export function profileForSize(brand, size, { maxWeight = HEAVIEST, limit = HEAVIEST } = {}) {
  const profile = { ...brand, weight: weightAt(size, brand.weight, maxWeight, limit) };
  if (size <= 17) profile.simple = true;
  return profile;
}

/**
 * Profile for an icon next to text. The drawing is the same at every font weight, only its line gets
 * thicker. Past the limit of a dense icon the line keeps growing, just slower: it never stops and
 * never turns back. In brands with contrast the difference closes bit by bit toward bold text.
 */
export function profileForText(brand, fontWeight, maxWeight = HEAVIEST) {
  const target = textMetrics(brand.typeface, fontWeight).weight;
  const eased = target <= maxWeight ? target : maxWeight + (target - maxWeight) * 0.3;
  const profile = { ...brand, text: true, simple: true };
  if (brand.contrast && brand.contrast < 0.85) {
    const boldness = Math.min(1, Math.max(0, (target - 1.7) / 1.2));
    profile.contrast = +(brand.contrast + (0.85 - brand.contrast) * boldness).toFixed(3);
  }
  profile.weight = balanceContrast(profile.contrast, eased);
  return profile;
}
