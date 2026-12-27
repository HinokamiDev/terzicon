// The closest tone of a color that can be seen on a ground. The math comes from the color engine that
// is made next to Terzicon, by the same author. No dependencies, so the site uses it in the browser too.

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

function normalize(hex) {
  const match = HEX.exec(String(hex).trim());
  if (!match) throw new Error(`Not a color: ${hex}`);
  const digits = match[1].toLowerCase();
  return `#${digits.length === 3 ? [...digits].map((d) => d + d).join('') : digits}`;
}

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const toLinear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const linear = (hex) => channels(hex).map(toLinear);

function fromLinear(rgb) {
  const byte = (v) => Math.round(toGamma(Math.min(1, Math.max(0, v))) * 255);
  return `#${rgb.map((v) => byte(v).toString(16).padStart(2, '0')).join('')}`;
}

/** Relative luminance and contrast ratio, WCAG 2.2. */
function luminance(hex) {
  const [r, g, b] = linear(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

/** Oklab, Björn Ottosson 2020. */
function linearToOklab([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function toOklch(hex) {
  const [L, a, b] = linearToOklab(linear(hex));
  return { l: L, c: Math.hypot(a, b), h: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
}

/** Hex of an OKLCH color, or null when a screen (sRGB) cannot show it. */
function fromOklch({ l, c, h }) {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
  if (rgb.some((v) => v < -0.0005 || v > 1.0005)) return null;
  return fromLinear(rgb);
}

/** CIELAB, white point D65. */
function linearToLab([r, g, b]) {
  const f = (t) => (t > 216 / 24389 ? Math.cbrt(t) : ((24389 / 27) * t + 16) / 116);
  const x = f((0.4123907993 * r + 0.3575843394 * g + 0.1804807884 * b) / 0.9504559271);
  const y = f(0.2126390059 * r + 0.7151686788 * g + 0.0721923154 * b);
  const z = f((0.0193308187 * r + 0.1191947798 * g + 0.9505321522 * b) / 1.0890577508);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}
const toLab = (hex) => linearToLab(linear(hex));

const deg = 180 / Math.PI;
/** How different two CIELAB colors look: CIEDE2000. */
function labDistance([L1, a1, b1], [L2, a2, b2]) {
  const mean = (Math.hypot(a1, b1) + Math.hypot(a2, b2)) / 2;
  const g = 0.5 * (1 - Math.sqrt(mean ** 7 / (mean ** 7 + 25 ** 7)));
  const [A1, A2] = [a1 * (1 + g), a2 * (1 + g)];
  const [C1, C2] = [Math.hypot(A1, b1), Math.hypot(A2, b2)];
  const hue = (a, b) => (a || b ? (Math.atan2(b, a) * deg + 360) % 360 : 0);
  const [h1, h2] = [hue(A1, b1), hue(A2, b2)];
  let dh = C1 * C2 ? h2 - h1 : 0;
  if (dh > 180) dh -= 360;
  if (dh < -180) dh += 360;
  const dL = L2 - L1;
  const dC = C2 - C1;
  const dH = 2 * Math.sqrt(C1 * C2) * Math.sin(dh / 2 / deg);
  const L = (L1 + L2) / 2;
  const C = (C1 + C2) / 2;
  let H = h1 + h2;
  if (C1 * C2) {
    if (Math.abs(h1 - h2) > 180) H += H < 360 ? 360 : -360;
    H /= 2;
  }
  const cos = (x) => Math.cos(x / deg);
  const T =
    1 - 0.17 * cos(H - 30) + 0.24 * cos(2 * H) + 0.32 * cos(3 * H + 6) - 0.2 * cos(4 * H - 63);
  const SL = 1 + (0.015 * (L - 50) ** 2) / Math.sqrt(20 + (L - 50) ** 2);
  const SC = 1 + 0.045 * C;
  const SH = 1 + 0.015 * C * T;
  const turn = 60 * Math.exp(-(((H - 275) / 25) ** 2));
  const RT = -2 * Math.sqrt(C ** 7 / (C ** 7 + 25 ** 7)) * Math.sin(turn / deg);
  return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH));
}
const distance = (a, b) => labDistance(toLab(a), toLab(b));

/** The weakest contrast a color has on a list of grounds. */
const weakest = (hex, grounds) => Math.min(...grounds.map((g) => contrast(hex, g)));
const passes = (hex, grounds, least) => weakest(hex, grounds) >= least;

/** Every screen color around a point in OKLCH: `span` steps of `step` to each side. */
function* around({ l, c, h }, step, span) {
  for (let i = -span.l; i <= span.l; i++)
    for (let j = -span.c; j <= span.c; j++)
      for (let k = -span.h; k <= span.h; k++) {
        const at = { l: l + i * step.l, c: c + j * step.c, h: h + k * step.h };
        if (at.l < 0 || at.l > 1 || at.c < 0) continue;
        const hex = fromOklch(at);
        if (hex) yield { hex, at };
      }
}

/** The color that looks closest to `hex` and still reaches the contrast on every ground. */
export function nearestPassing(hex, grounds, least) {
  if (passes(hex, grounds, least)) return hex;
  const from = toOklch(hex);
  const ranked = (points) => {
    const found = new Map();
    for (const { hex: tone, at } of points) {
      if (!found.has(tone) && passes(tone, grounds, least)) {
        found.set(tone, { hex: tone, at, away: distance(tone, hex) });
      }
    }
    return [...found.values()].sort((a, b) => a.away - b.away);
  };
  const steps = Math.ceil(from.c / 0.01) + 2;
  // The closest tones sit in more than one valley: follow the best few, each to its bottom.
  const starts = ranked(around(from, { l: 0.02, c: 0.01, h: 3 }, { l: 50, c: steps, h: 8 }));
  let best = starts[0];
  if (!best) return null;
  for (let start of starts.slice(0, 6)) {
    for (const size of [1, 0.5, 0.25, 0.12]) {
      const step = { l: 0.008 * size, c: 0.006 * size, h: 2 * size };
      for (let turn = 0; turn < 12; turn++) {
        const [next] = ranked(around(start.at, step, { l: 2, c: 2, h: 2 }));
        if (!next || next.away >= start.away) break;
        start = next;
      }
    }
    if (start.away < best.away) best = start;
  }
  return sameHue(hex, grounds, least, best) || best.hex;
}

/** Half of the smallest step an eye notices (1 in CIEDE2000): two such tones are equally close. */
const EQUAL = 0.5;

/** Of the tones that are equally close, the one that turns least away from the hue of the brand. */
function sameHue(hex, grounds, least, best) {
  const from = toOklch(hex);
  const away = Math.abs(((best.at.h - from.h + 540) % 360) - 180);
  for (let turn = 0; turn < away; turn += 0.5) {
    let found = null;
    for (const h of turn ? [from.h - turn, from.h + turn] : [from.h]) {
      for (let i = -12; i <= 12; i++)
        for (let j = -16; j <= 16; j++) {
          const at = { l: best.at.l + i * 0.004, c: best.at.c + j * 0.003, h };
          const tone = at.c >= 0 && fromOklch(at);
          if (!tone || !passes(tone, grounds, least)) continue;
          const gap = distance(tone, hex);
          if (gap <= best.away + EQUAL && (!found || gap < found.gap)) found = { hex: tone, gap };
        }
    }
    if (found) return found.hex;
  }
  return null;
}

/** An icon has to stand out from its ground this much, WCAG 2.2, 1.4.11. */
export const ICON = 3;

/** The color itself when an icon in it can be seen on the paper, otherwise its closest visible tone. */
export const visibleOn = (color, paper) =>
  (nearestPassing(normalize(color), [normalize(paper)], ICON) || color).toUpperCase();
