// The set as IconifyJSON, the format that unplugin-icons, UnoCSS, Tailwind, the Iconify components and
// editor plugins read. Names are those of the SVG files: "cart", "cart-selected", "cart-16".

/**
 * @param {Object<string, string>} bodies  content of the <svg> for each name
 * @param {string} [brand]                 without it this is the base set
 */
export function iconify(bodies, brand) {
  return {
    prefix: brand ? `terzicon-${brand}` : 'terzicon',
    info: {
      name: brand ? `Terzicon ${brand}` : 'Terzicon',
      author: { name: 'Burak Reis' },
      license: { title: 'MIT', spdx: 'MIT' },
      total: Object.keys(bodies).length,
      height: 24,
    },
    icons: Object.fromEntries(Object.entries(bodies).map(([name, body]) => [name, { body }])),
    width: 24,
    height: 24,
  };
}
