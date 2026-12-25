// Turns the drawings of the set into Svelte components. Copied next to the generated files.
import Icon from './Icon.svelte';
import TextIcon from './TextIcon.svelte';

export { default as IconButton } from './IconButton.svelte';

/** A Svelte component is a function of its place and its props; this one adds the drawing to them. */
const withDrawing = (Component) => (drawing) => {
  const add = { get: (props, key) => (key === 'drawing' ? drawing : props[key]) };
  return Object.assign((place, props) => Component(place, new Proxy(props, add)), {
    label: drawing.label,
  });
};

export const createIcon = /*#__PURE__*/ withDrawing(Icon);
export const createTextIcon = /*#__PURE__*/ withDrawing(TextIcon);
