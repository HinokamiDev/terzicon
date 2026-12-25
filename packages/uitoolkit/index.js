// Unity UI Toolkit: one element that draws every icon, and one text file for each icon.
//
// An imported SVG keeps the colors it was drawn with, and a tint multiplies all of them. So an SVG
// can have the colors of the brand or follow the text, but not both. The element paints the paths
// itself: the line takes the color of the text and the rest comes from USS variables.
import fs from 'node:fs';

const ELEMENT = fs.readFileSync(new URL('./TerziconIcon.cs', import.meta.url), 'utf8');

/** "cart" as lines: state, size or text weight, role of the color, path. */
function iconFile(icon, { sizes, text }) {
  const lines = icon.mirrorInRtl ? ['mirror'] : [];
  for (const [kind, states] of Object.entries({ size: sizes, text })) {
    for (const [state, drawings] of Object.entries(states)) {
      for (const [key, paths] of Object.entries(drawings)) {
        for (const [role, data] of paths) lines.push([kind, state, key, role, data].join('\t'));
      }
    }
  }
  return [`Resources/Terzicon/${icon.name}.txt`, lines.join('\n') + '\n'];
}

/** The base set has no colors of its own. There, everything takes the color of the text. */
function element({ colors, text }) {
  const own = Object.entries({ Accent: colors.a, Secondary: colors.s, Tint: colors.t });
  return own
    .filter(([, color]) => /^#/.test(color || ''))
    .reduce(
      (code, [name, color]) => code.replace(new RegExp(`(${name} = )null`), `$1"${color}"`),
      ELEMENT,
    )
    .replace(/(TextSize = )[^;]+/, `$1${text.em}f`);
}

/** Files for these icons, as [path, content]. The folder is any folder inside Assets. */
export function uitoolkitFiles({ set, icons, drawingsOf }) {
  return [
    ['TerziconIcon.cs', element(set)],
    ...icons.map((icon) => iconFile(icon, drawingsOf(icon))),
  ];
}
