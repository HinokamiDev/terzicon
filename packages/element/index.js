// <terzicon-icon name="cart" selected></terzicon-icon>, for pages without a framework.
import { SVG, iconLayers, textPaths, textStyle } from '../drawings/core.js';
import { motion } from './motion.js';

const TAG = 'terzicon-icon';
const STATES = ['selected', 'badge', 'half'];
const VALUES = ['name', 'size', 'weight'];

const css = `:host { display: inline-block; flex: none; vertical-align: middle; }
:host([weight]) { vertical-align: ${textStyle.verticalAlign}; }
:host([hidden]) { display: none; }
svg { display: block; }
${motion}`;

let sheet;
function sharedSheet() {
  if (!sheet) {
    sheet = new CSSStyleSheet();
    sheet.replaceSync(css);
  }
  return sheet;
}

const setAttributes = (node, attributes) => {
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  return node;
};

function svgNode(tag, attributes, children = []) {
  const node = setAttributes(document.createElementNS(SVG.xmlns, tag), attributes);
  node.append(...children);
  return node;
}

const pathNodes = (paths) => paths.map((path) => svgNode('path', path));

function createElementClass() {
  const icons = new Map();
  const textIcons = new Map();
  const waiting = new Set();

  class TerziconIcon extends HTMLElement {
    static observedAttributes = [...VALUES, ...STATES, 'animate', 'title', 'aria-label'];

    /** Adds drawings that <terzicon-icon> can show by name. */
    static add(drawings) {
      for (const drawing of drawings) {
        // The drawings of an icon that stands alone are called 24, 20 and 16.
        const list = drawing.states.default[24] ? icons : textIcons;
        list.set(drawing.name, drawing);
      }
      for (const element of [...waiting]) element.#render();
    }

    #internals = this.attachInternals();
    #animated = '';

    connectedCallback() {
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' }).adoptedStyleSheets = [sharedSheet()];
        // A framework may have set a property before this class was there.
        for (const name of [...VALUES, ...STATES]) {
          if (!Object.hasOwn(this, name)) continue;
          const value = this[name];
          delete this[name];
          this[name] = value;
        }
      }
      this.#render();
    }

    disconnectedCallback() {
      waiting.delete(this);
    }

    attributeChangedCallback() {
      if (this.shadowRoot && this.isConnected) this.#render();
    }

    #render() {
      const { name, size, weight } = this;
      const wanted = Object.fromEntries(STATES.map((state) => [state, this[state]]));
      this.#nameForScreenReaders();
      const isText = weight !== null;
      const drawing = (isText ? textIcons : icons).get(name);
      if (!drawing) {
        waiting.add(this);
        this.#animated = '';
        this.shadowRoot.replaceChildren();
        return;
      }
      waiting.delete(this);

      const attributes = { ...SVG, 'aria-hidden': 'true' };
      if (isText) {
        const { width, height } = textStyle;
        const paths = textPaths(drawing, { weight: Number(weight) || undefined, ...wanted });
        this.#animated = '';
        this.shadowRoot.replaceChildren(
          svgNode('svg', { ...attributes, width, height }, pathNodes(paths)),
        );
        return;
      }

      const layers = iconLayers(drawing, {
        size: size ?? undefined,
        ...wanted,
        animate: this.hasAttribute('animate'),
      });
      // The same two layers stay when only `selected` changes, or CSS would have nothing to move.
      const animated = layers.length > 1 ? JSON.stringify([name, size, wanted.badge]) : '';
      if (animated && animated === this.#animated) {
        const groups = this.shadowRoot.querySelectorAll('g');
        layers.forEach((layer, i) => setAttributes(groups[i], layer.attributes));
        return;
      }
      this.#animated = animated;
      const content = layers.flatMap(({ name: layer, attributes: own, paths }) =>
        layer ? svgNode('g', { class: layer, ...own }, pathNodes(paths)) : pathNodes(paths),
      );
      const pixels = size ?? 24;
      this.shadowRoot.replaceChildren(
        svgNode('svg', { ...attributes, width: pixels, height: pixels }, content),
      );
    }

    /** A named icon is read aloud; without a name there is only the hidden drawing. */
    #nameForScreenReaders() {
      const title = this.getAttribute('title');
      const named = title || this.ariaLabel || this.hasAttribute('aria-labelledby');
      this.#internals.role = named ? 'img' : null;
      this.#internals.ariaLabel = title || null;
      this.#internals.ariaHidden = named ? null : 'true';
    }
  }

  for (const name of VALUES) {
    Object.defineProperty(TerziconIcon.prototype, name, {
      configurable: true,
      get() {
        return this.getAttribute(name);
      },
      set(value) {
        if (value === null || value === undefined) this.removeAttribute(name);
        else this.setAttribute(name, value);
      },
    });
  }
  for (const name of STATES) {
    Object.defineProperty(TerziconIcon.prototype, name, {
      configurable: true,
      get() {
        return this.hasAttribute(name);
      },
      set(value) {
        this.toggleAttribute(name, !!value);
      },
    });
  }
  return TerziconIcon;
}

/**
 * Makes <terzicon-icon> show these drawings. Can be called again with more of them, also by another
 * script on the same page. On a server it does nothing.
 */
export function define(drawings) {
  if (!globalThis.customElements) return;
  if (!customElements.get(TAG)) customElements.define(TAG, createElementClass());
  customElements.get(TAG).add(drawings);
}
