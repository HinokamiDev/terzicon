import type { Drawing } from '../drawings/drawing.js';

/**
 * Makes `<terzicon-icon>` show these drawings, by their `name`. Drawings from `/drawings` stand alone,
 * those from `/drawings/text` show when the element has a `weight`. On a server it does nothing.
 */
export function define(drawings: Drawing[]): void;

export interface TerziconIcon extends HTMLElement {
  name: string | null;
  /** Pixels, or a length such as "1em". 16 and 20 pick a simpler drawing. */
  size: string | number | null;
  /** font-weight of the text next to the icon */
  weight: string | number | null;
  /** Filled state */
  selected: boolean;
  /** Dot for something new, on icons that have one */
  badge: boolean;
  /** Half filled, on the star */
  half: boolean;
}

declare global {
  interface HTMLElementTagNameMap {
    'terzicon-icon': TerziconIcon;
  }
}
