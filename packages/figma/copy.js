// "Copy to Figma": turns the SVG of an icon into one that lands in Figma as a frame with the name of the
// component and one clean layer for each color. No dependencies; the website can import it.
//
//   import { svgForFigma } from '../../packages/figma/copy.js';
//   onCopy(button, () => svgForFigma({ svg, name: 'Cart' }, brand), text);
import { ROLES, layerNames } from './src/names.js';

const GAP = 16;

/** Name of a color in this brand. The ink is also the answer for currentColor, which Figma draws black. */
const roleOf = (brand, color) =>
  [...ROLES].reverse().find((role) => brand[role]?.toLowerCase() === color.toLowerCase()) || 'ink';

const escape = (text) => text.replace(/[&<>"]/g, (letter) => `&#${letter.charCodeAt(0)};`);

function read(svg) {
  const [, size] = svg.match(/<svg[^>]* width="([\d.]+)"/) || [];
  const shapes = [...svg.matchAll(/<path([^>]*)>/g)].map(([, attributes]) => ({
    color: attributes.match(/ fill="([^"]+)"/)?.[1] || 'currentColor',
    data: attributes.match(/ d="([^"]+)"/)[1],
  }));
  return { size: Number(size) || 24, shapes };
}

function draw({ svg, name }, brand, x) {
  const { size, shapes } = read(svg);
  const named = shapes.map(({ color, data }) => [roleOf(brand, color), data]);
  const ids = layerNames(named);
  const paths = named.map(
    ([role, data], i) => `<path id="${ids[i]}" fill="${brand[role]}" d="${data}"/>`,
  );
  const start = `<svg xmlns="http://www.w3.org/2000/svg" id="${escape(name)}"${x === undefined ? '' : ` x="${x}"`}`;
  return {
    size,
    text: `${start} width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">${paths.join('')}</svg>`,
  };
}

/**
 * @param {{ svg: string, name: string }} icon   an SVG of this set and its component name, "Cart"
 * @param {{ ink: string, accent?: string, secondary?: string, tint?: string }} brand
 */
export const svgForFigma = (icon, brand) => draw(icon, brand).text;

/**
 * Several icons in one copy, side by side.
 * @param {{ svg: string, name: string }[]} icons
 * @param {{ ink: string, accent?: string, secondary?: string, tint?: string }} brand
 */
export function sheetForFigma(icons, brand) {
  let x = 0;
  let height = 0;
  const parts = icons.map((icon) => {
    const { size, text } = draw(icon, brand, x);
    x += size + GAP;
    height = Math.max(height, size);
    return text;
  });
  const width = Math.max(0, x - GAP);
  return `<svg xmlns="http://www.w3.org/2000/svg" id="Terzicon" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" fill="none">${parts.join('')}</svg>`;
}
