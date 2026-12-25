// Names that people see in Figma. The plugin, the copied SVG and the tests all read them from here.

/**
 * States of an icon and what they are called in the State property of a component.
 * @type {Record<string, string>}
 */
export const STATES = {
  default: 'Default',
  selected: 'Selected',
  badge: 'Badge',
  'selected-badge': 'Selected badge',
  half: 'Half',
};

/** Two colors are a way to paint an icon, not one of its states: components do not have them. */
export const TWO_TONE = 'two-tone';

/** Colors of a set. A layer has the name of its color, so a color survives when icons are swapped. */
export const ROLES = ['ink', 'accent', 'secondary', 'tint'];

/** @type {(state: string, size: number) => string} */
export const variantName = (state, size) => `State=${STATES[state]}, Size=${size}`;

/**
 * Layer names for shapes in drawing order: ink, accent, ink 2
 * @param {[string, string][]} shapes  color name and path
 */
export function layerNames(shapes) {
  /** @type {Record<string, number>} */
  const seen = {};
  return shapes.map(([role]) => {
    seen[role] = (seen[role] || 0) + 1;
    return seen[role] === 1 ? role : `${role} ${seen[role]}`;
  });
}
