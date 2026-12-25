export const svgTag = (size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24">`;

/** "cart", "cart-selected", "cart-selected-16" */
export const fileName = (name, state, size = 24) =>
  [name, state === 'default' ? null : state, size === 24 ? null : size].filter(Boolean).join('-');

/** Shapes with colors that CSS can change. A page rule such as `svg { stroke }` does not reach them. */
export const cssPaths = (paths, colors) =>
  paths.map(([role, data]) => `<path stroke="none" fill="${colors[role]}" d="${data}"/>`).join('');

export const symbolTag = (id, body) => `<symbol id="${id}" viewBox="0 0 24 24">${body}</symbol>`;
