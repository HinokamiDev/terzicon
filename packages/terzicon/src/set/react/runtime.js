// Shared by every React component of the set. Copied next to the generated files.
import { createElement, forwardRef } from 'react';
import {
  SVG,
  accessibility,
  buttonLabel,
  iconLayers,
  textPaths,
  textStyle,
} from '../drawings/core.js';

const drawPaths = (paths) => paths.map((path, i) => createElement('path', { key: i, ...path }));

const drawLayer = ({ name, attributes, paths }) =>
  name
    ? createElement('g', { key: name, className: name, ...attributes }, drawPaths(paths))
    : drawPaths(paths);

function finish(Icon, { component, label }) {
  Icon.displayName = component;
  Icon.label = label;
  return Icon;
}

/** An icon that stands alone. */
export function createIcon(drawing) {
  const Icon = forwardRef(function Icon(
    { size = 24, title, selected, badge, half, animate, ...props },
    ref,
  ) {
    const layers = iconLayers(drawing, { size, selected, badge, half, animate });
    const attributes = { ref, ...SVG, width: size, height: size };
    return createElement(
      'svg',
      { ...attributes, ...accessibility(title, props), ...props },
      ...layers.map(drawLayer),
    );
  });
  return finish(Icon, drawing);
}

/**
 * An icon next to text. `weight` is the font-weight of that text; the size follows its font size and
 * the middle of the icon sits at the middle of a capital letter.
 */
export function createTextIcon(drawing) {
  const TextIcon = forwardRef(function TextIcon(
    { weight, title, selected, badge, half, style, ...props },
    ref,
  ) {
    return createElement(
      'svg',
      {
        ref,
        ...SVG,
        style: { ...textStyle, ...style },
        ...accessibility(title, props),
        ...props,
      },
      drawPaths(textPaths(drawing, { weight, selected, badge, half })),
    );
  });
  return finish(TextIcon, drawing);
}

/** A button with an icon only. It always has a name: `label`, or else the name of the icon. */
export const IconButton = /*#__PURE__*/ forwardRef(function IconButton(
  { icon: Icon, label, lang, size = 24, selected, badge, animate = true, ...props },
  ref,
) {
  return createElement(
    'button',
    {
      ref,
      type: 'button',
      'aria-label': buttonLabel(Icon, label, lang),
      ...(selected === undefined ? {} : { 'aria-pressed': !!selected }),
      ...props,
    },
    createElement(Icon, { size, selected, badge, animate }),
  );
});
