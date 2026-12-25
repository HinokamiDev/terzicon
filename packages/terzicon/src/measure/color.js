// Color math for reading a brand. Colors come as "rgb(1, 2, 3)" or "#010203".

const channels = (color) => {
  const hex = color?.match(/^#(..)(..)(..)/);
  if (hex) return hex.slice(1, 4).map((x) => parseInt(x, 16));
  return (color?.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
};

export const toHex = (color) =>
  '#' +
  channels(color)
    .map((v) => Math.round(v).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

/** Relative luminance, as WCAG defines it. */
export function luminance(color) {
  const [r, g, b] = channels(color).map((value) => {
    const v = value / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

/** How colorful a color looks: 0 for gray and black, 1 for pure red. */
export function vividness(color) {
  const values = channels(color);
  const max = Math.max(...values);
  const min = Math.min(...values);
  return max ? ((max - min) / max) * (max / 255) : 0;
}

function hue(color) {
  const [r, g, b] = channels(color);
  const max = Math.max(r, g, b);
  const range = max - Math.min(r, g, b);
  if (!range) return 0;
  if (max === r) return 60 * (((g - b) / range + 6) % 6);
  if (max === g) return 60 * ((b - r) / range + 2);
  return 60 * ((r - g) / range + 4);
}

/** Angle between two hues, up to 180. */
export function hueDistance(a, b) {
  const distance = Math.abs(hue(a) - hue(b));
  return Math.min(distance, 360 - distance);
}
