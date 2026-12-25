import type { ButtonHTMLAttributes, FunctionalComponent, SVGAttributes } from 'vue';
import type { Label } from '../drawings/drawing.js';

interface StateProps {
  /** Read aloud by screen readers. Without a name the icon counts as decoration. */
  title?: string;
  /** Filled state */
  selected?: boolean;
  /** Dot for something new, on icons that have one */
  badge?: boolean;
  /** Half filled, on the star */
  half?: boolean;
}

export interface IconProps extends StateProps, /* @vue-ignore */ SVGAttributes {
  /** Pixels, or a length such as "1em". 16 and 20 pick a simpler drawing. */
  size?: number | string;
  /** Grows the fill when selected; needs terzicon.css */
  animate?: boolean;
}

export interface TextIconProps extends StateProps, /* @vue-ignore */ SVGAttributes {
  /** font-weight of the text next to the icon */
  weight?: number | string;
}

export type Icon = FunctionalComponent<IconProps> & { label: Label };
export type TextIcon = FunctionalComponent<TextIconProps> & { label: Label };

export interface IconButtonProps extends /* @vue-ignore */ ButtonHTMLAttributes {
  icon: Icon;
  /** Accessible name. Defaults to the icon's own name. */
  label?: string;
  /** Language of the default name */
  lang?: 'en' | 'tr';
  size?: number | string;
  selected?: boolean;
  badge?: boolean;
  animate?: boolean;
}

export const IconButton: FunctionalComponent<IconButtonProps>;
