// Shared by every Vue component of the set. Copied next to the generated files.
import { h } from 'vue';
import {
  SVG,
  accessibility,
  buttonLabel,
  iconLayers,
  textPaths,
  textStyle,
} from '../drawings/core.js';

const STATES = { title: String, selected: Boolean, badge: Boolean, half: Boolean };
const SIZE = { type: [Number, String], default: 24 };

const drawPaths = (paths) => paths.map((path) => h('path', path));

function finish(Icon, { component, label }, props) {
  Icon.displayName = component;
  Icon.label = label;
  Icon.props = props;
  return Icon;
}

/** An icon that stands alone. */
export function createIcon(drawing) {
  const Icon = ({ title, size, ...wanted }, { attrs }) => {
    const content = iconLayers(drawing, { size, ...wanted }).flatMap(
      ({ name, attributes, paths }) =>
        name ? h('g', { class: name, ...attributes }, drawPaths(paths)) : drawPaths(paths),
    );
    const attributes = { ...SVG, width: size, height: size, ...accessibility(title, attrs) };
    return h('svg', attributes, content);
  };
  return finish(Icon, drawing, { ...STATES, size: SIZE, animate: Boolean });
}

/**
 * An icon next to text. `weight` is the font-weight of that text; the size follows its font size and
 * the middle of the icon sits at the middle of a capital letter.
 */
export function createTextIcon(drawing) {
  const TextIcon = ({ title, ...wanted }, { attrs }) =>
    h(
      'svg',
      { ...SVG, style: textStyle, ...accessibility(title, attrs) },
      drawPaths(textPaths(drawing, wanted)),
    );
  return finish(TextIcon, drawing, { ...STATES, weight: [Number, String] });
}

/** A button with an icon only. It always has a name: `label`, or else the name of the icon. */
export const IconButton = /*#__PURE__*/ Object.assign(
  ({ icon, label, lang, size, selected, badge, animate }) =>
    h(
      'button',
      { type: 'button', 'aria-label': buttonLabel(icon, label, lang), 'aria-pressed': selected },
      [h(icon, { size, selected, badge, animate })],
    ),
  {
    displayName: 'IconButton',
    props: {
      icon: { type: Function, required: true },
      label: String,
      lang: String,
      size: SIZE,
      // Without a value the button is not a toggle.
      selected: { type: Boolean, default: undefined },
      badge: Boolean,
      animate: { type: Boolean, default: true },
    },
  },
);
