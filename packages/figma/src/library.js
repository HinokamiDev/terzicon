// Draws icons in a Figma file: variables, component sets and single icons. Everything it makes carries
// a mark, so that a later run finds it, wherever it was moved to, and changes it in place.
import { layerNames, variantName } from './names.js';

/**
 * @typedef {{ state: string, size: number, shapes: [string, string][] }} Variant
 * @typedef {object} Icon  from forFigma
 * @property {string} name
 * @property {string} component
 * @property {string} title
 * @property {string} topic
 * @property {string} description
 * @property {Variant[]} variants
 * @typedef {Record<string, string>} Colors  { ink: '#14161a' }
 * @typedef {(role: string) => SolidPaint} PaintOf
 * @typedef {{ parent: BaseNode & ChildrenMixin, x: number, y: number }} Place
 * @typedef {{ parent: BaseNode, x: number, y: number, absoluteX: number, absoluteY: number }} Drop
 */

const NAMESPACE = 'terzicon';
const LABEL_FONT = { family: 'Inter', style: 'Regular' };
const TOPIC_FONT = { family: 'Inter', style: 'Medium' };
const VARIANT_GAP = 16;
const CELL_WIDTH = 124; // three sizes in a row
const COLUMNS = 12;
const WINDOW_WIDTH = 380;
const PICTURE = 40; // pixels; larger than this an icon is a picture and gets a lighter line
const SEEN = 3.3; // contrast that a shape needs, a little above the 3 of WCAG
const LIGHT_INK = '#ffffff';
const DARK_INK = '#1e1e1e';
const LIGHT_PAPER = '#ffffff';
const DARK_PAPER = '#1e1e1e';

/** @param {string} hex @returns {RGB} */
const rgb = (hex) => {
  const channel = (/** @type {number} */ at) => parseInt(hex.slice(at, at + 2), 16) / 255;
  return { r: channel(1), g: channel(3), b: channel(5) };
};
/** @param {RGB} color */
const toHex = ({ r, g, b }) =>
  '#' +
  [r, g, b]
    .map((channel) =>
      Math.round(channel * 255)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
/** @param {string} hex @returns {SolidPaint} */
const solid = (hex) => ({ type: 'SOLID', color: rgb(hex) });

/** Short code that changes with the drawing. @param {Variant['shapes']} shapes */
function fingerprint(shapes) {
  let hash = 5381;
  for (const letter of JSON.stringify(shapes)) hash = (hash * 33 + letter.charCodeAt(0)) >>> 0;
  return hash.toString(36);
}

/** @param {PluginDataMixin} node @param {string} key */
const readMark = (node, key) => node.getSharedPluginData(NAMESPACE, key);
/** @param {PluginDataMixin} node @param {string} key @param {string} value */
const writeMark = (node, key, value) => node.setSharedPluginData(NAMESPACE, key, value);

/**
 * A copy of a component keeps its marks. The original also knows its own id; a copy has another one and
 * is left alone, unless the original is gone.
 * @param {BaseNode} node @param {string} key @param {string} value
 */
function markAsOwn(node, key, value) {
  writeMark(node, key, value);
  writeMark(node, 'id', node.id);
}
/**
 * @template {BaseNode} T
 * @param {readonly T[]} nodes @param {string} key
 * @returns {Map<string, T>}
 */
function originals(nodes, key) {
  const found = new Map();
  for (const node of nodes) {
    const value = readMark(node, key);
    if (value && (!found.has(value) || readMark(node, 'id') === node.id)) found.set(value, node);
  }
  return found;
}

/** @param {Variant} variant */
const variantKey = ({ state, size }) => `${state} ${size}`;

/** @typedef {PageNode | FrameNode | SectionNode | ComponentNode} Container */
/** @param {BaseNode} node @returns {node is Container} */
const isContainer = (node) => ['PAGE', 'FRAME', 'SECTION', 'COMPONENT'].includes(node.type);

/**
 * Nothing can be added inside an instance, and nothing should go inside another icon.
 * @param {BaseNode | null} parent @returns {parent is Container}
 */
function canHold(parent) {
  if (!parent || !isContainer(parent)) return false;
  for (let node = /** @type {BaseNode | null} */ (parent); node; node = node.parent) {
    if (node.type === 'INSTANCE' || readMark(node, 'placed') || readMark(node, 'variant'))
      return false;
  }
  return true;
}

/**
 * An empty square is a tile for an icon: a button, an app icon, the cover of a story.
 * @param {Container} node
 */
const isTile = (node) =>
  'layoutMode' in node &&
  node.layoutMode === 'NONE' &&
  !node.children.length &&
  Math.abs(node.width - node.height) < 1;

/** Light from 0 to 1, the way an eye weighs the channels. @param {RGB} color */
const lightOf = ({ r, g, b }) => 0.299 * r + 0.587 * g + 0.114 * b;

/** Color of the nearest paper behind a node. @param {BaseNode | null} parent */
function paperBehind(parent) {
  for (let node = parent; node; node = node.parent) {
    const fills = 'backgrounds' in node ? node.backgrounds : 'fills' in node ? node.fills : [];
    const paper = Array.isArray(fills)
      ? fills.find((fill) => fill.type === 'SOLID' && fill.visible !== false)
      : null;
    if (paper && (paper.opacity ?? 1) >= 0.5) return /** @type {SolidPaint} */ (paper).color;
  }
  return null;
}

/**
 * The ink that can be seen on this paper, or null when the ink of the set is fine.
 * @param {string} ink @param {RGB | null} paper
 */
function inkFor(ink, paper) {
  if (!paper || Math.abs(lightOf(rgb(ink)) - lightOf(paper)) >= 0.35) return null;
  return lightOf(paper) < 0.6 ? LIGHT_INK : DARK_INK;
}

/** How strongly two colors differ, from 1 to 21 (WCAG). @param {RGB} a @param {RGB} b */
function contrastOf(a, b) {
  const linear = (/** @type {number} */ v) =>
    v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  const [x, y] = [a, b].map(
    (c) => 0.2126 * linear(c.r) + 0.7152 * linear(c.g) + 0.0722 * linear(c.b),
  );
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/**
 * A deep accent sinks into dark paper. It keeps its hue and gets just as light as a shape needs to be
 * seen; null when it is fine, or when the paper is light.
 * @param {string} accent @param {RGB | null} paper
 */
function accentFor(accent, paper) {
  if (!paper || lightOf(paper) > 0.4) return null;
  const color = rgb(accent);
  if (contrastOf(color, paper) >= SEEN) return null;
  // Toward the full color first, then toward white.
  const strongest = Math.max(color.r, color.g, color.b, 0.01);
  for (let step = 1; step <= 40; step++) {
    const scale = Math.min(1 / strongest, 1 + step * 0.05);
    const white = Math.max(0, step * 0.05 - (1 / strongest - 1)) * 0.5;
    const channel = (/** @type {number} */ v) => Math.min(1, v * scale + (1 - v * scale) * white);
    const lighter = { r: channel(color.r), g: channel(color.g), b: channel(color.b) };
    if (contrastOf(lighter, paper) >= SEEN) return toHex(lighter);
  }
  return LIGHT_INK;
}

/** @param {PluginAPI} figma  the global of a Figma plugin */
export function createLibrary(figma) {
  /**
   * @template {'COMPONENT_SET' | 'FRAME'} T
   * @param {string} key @param {T} type
   */
  const marked = (key, type) =>
    originals(
      figma.root.findAllWithCriteria({
        types: [type],
        sharedPluginData: { namespace: NAMESPACE, keys: [key] },
      }),
      key,
    );

  async function findIcons() {
    await figma.loadAllPagesAsync();
    return marked('icon', 'COMPONENT_SET');
  }

  /**
   * @template {FrameNode | ComponentNode | ComponentSetNode} T
   * @param {T} node @param {string} name
   */
  function plain(node, name) {
    node.name = name;
    node.fills = [];
    node.clipsContent = false;
    return node;
  }

  /** @param {string} name @param {'HORIZONTAL' | 'VERTICAL'} direction @param {number} gap */
  function createStack(name, direction, gap) {
    const stack = plain(figma.createFrame(), name);
    stack.layoutMode = direction;
    stack.primaryAxisSizingMode = 'AUTO';
    stack.counterAxisSizingMode = 'AUTO';
    stack.itemSpacing = gap;
    return stack;
  }

  /**
   * Fixed width, as many rows as it takes.
   * @param {FrameNode | ComponentSetNode} node
   * @param {number} width @param {number} gap @param {number} rowGap
   */
  function wrapAt(node, width, gap, rowGap) {
    node.layoutMode = 'HORIZONTAL';
    node.layoutWrap = 'WRAP';
    node.itemSpacing = gap;
    node.counterAxisSpacing = rowGap;
    node.resize(width, node.height);
    node.primaryAxisSizingMode = 'FIXED';
    node.counterAxisSizingMode = 'AUTO';
  }

  /** @param {string} characters @param {FontName} fontName @param {number} fontSize */
  function createText(characters, fontName, fontSize) {
    const text = figma.createText();
    text.fontName = fontName;
    text.fontSize = fontSize;
    text.characters = characters;
    text.fills = [solid('#767b83')]; // readable on white and on dark paper
    return text;
  }

  /** One variable for each color of the set. @param {Colors} colors */
  async function saveColors(colors) {
    const [collections, all] = await Promise.all([
      figma.variables.getLocalVariableCollectionsAsync(),
      figma.variables.getLocalVariablesAsync('COLOR'),
    ]);
    let collection = collections.find((one) => readMark(one, 'colors'));
    if (!collection) {
      collection = figma.variables.createVariableCollection('Terzicon');
      writeMark(collection, 'colors', 'yes');
    }
    const { id, defaultModeId } = collection;
    /** @type {Record<string, Variable>} */
    const variables = {};
    for (const [role, hex] of Object.entries(colors)) {
      let variable = all.find(
        (one) => one.variableCollectionId === id && readMark(one, 'role') === role,
      );
      if (!variable) {
        variable = figma.variables.createVariable(role, collection, 'COLOR');
        variable.scopes = ['ALL_FILLS', 'STROKE_COLOR'];
        variable.setVariableCodeSyntax('WEB', `var(--terzicon-${role})`);
        writeMark(variable, 'role', role);
      }
      // A color that somebody changed by hand, or connected to a color of their own, stays.
      const written = readMark(variable, 'value');
      const now = variable.valuesByMode[defaultModeId];
      const untouched = typeof now === 'object' && 'r' in now && toHex(now) === written;
      if (!written || untouched) {
        variable.setValueForMode(defaultModeId, rgb(hex));
        writeMark(variable, 'value', hex.toLowerCase());
      }
      variables[role] = variable;
    }
    return variables;
  }

  /**
   * Puts the shapes of a drawing into a component or a frame. Layers that are already there keep their
   * fill and only get the new outline, so that instances keep their own colors too.
   * @param {FrameNode | ComponentNode} parent
   * @param {Variant['shapes']} shapes @param {PaintOf} paintOf
   */
  function draw(parent, shapes, paintOf) {
    const names = layerNames(shapes);
    /** @type {Map<string, VectorNode>} */
    const layers = new Map();
    for (const layer of parent.children) {
      if (layer.type !== 'VECTOR') continue;
      if (/^(ink|accent|secondary|tint)( \d+)?$/.test(layer.name)) layers.set(layer.name, layer);
    }
    shapes.forEach(([role, data], i) => {
      let layer = layers.get(names[i]);
      layers.delete(names[i]);
      if (!layer) {
        layer = figma.createVector();
        layer.name = names[i];
        layer.strokes = [];
        layer.fills = [paintOf(role)];
        layer.constraints = { horizontal: 'SCALE', vertical: 'SCALE' };
      }
      if (parent.children[i] !== layer) parent.insertChild(i, layer);
      // Figma measures the new path from where the layer is now.
      layer.x = 0;
      layer.y = 0;
      layer.vectorPaths = [{ windingRule: 'NONZERO', data }];
    });
    for (const layer of layers.values()) layer.remove();
  }

  /** @param {Variant} variant @param {PaintOf} paintOf */
  function createVariant({ state, size, shapes }, paintOf) {
    const component = plain(figma.createComponent(), variantName(state, size));
    component.resize(size, size);
    component.lockAspectRatio();
    draw(component, shapes, paintOf);
    return component;
  }

  /** @param {ComponentNode} component @param {Variant} variant */
  function markVariant(component, variant) {
    markAsOwn(component, 'variant', variantKey(variant));
    writeMark(component, 'drawing', fingerprint(variant.shapes));
  }

  /** @param {Icon} icon @param {FrameNode} shelf @param {PaintOf} paintOf */
  function createIcon(icon, shelf, paintOf) {
    const cell = createStack(icon.component, 'VERTICAL', 4);
    shelf.appendChild(cell);
    const components = icon.variants.map((variant) => {
      const component = createVariant(variant, paintOf);
      cell.appendChild(component); // Figma combines only what is on one page
      return component;
    });
    const set = plain(figma.combineAsVariants(components, cell), icon.component);
    components.forEach((component, i) => markVariant(component, icon.variants[i]));
    // States in rows, sizes in columns.
    wrapAt(set, CELL_WIDTH, VARIANT_GAP, VARIANT_GAP);
    set.counterAxisAlignItems = 'CENTER';
    set.paddingTop = set.paddingBottom = VARIANT_GAP;
    set.paddingLeft = set.paddingRight = VARIANT_GAP;
    set.description = icon.description;
    markAsOwn(set, 'icon', icon.name);

    const label = createText(icon.title, LABEL_FONT, 11);
    cell.appendChild(label);
    label.textAlignHorizontal = 'CENTER';
    label.layoutSizingHorizontal = 'FILL';
  }

  /**
   * Returns whether anything changed.
   * @param {ComponentSetNode} set @param {Icon} icon @param {PaintOf} paintOf
   */
  function updateIcon(set, icon, paintOf) {
    let changed = false;
    if (set.name !== icon.component || set.description !== icon.description) {
      set.name = icon.component;
      set.description = icon.description;
      changed = true;
    }
    const components = originals(set.children, 'variant');
    for (const variant of icon.variants) {
      let component = /** @type {ComponentNode | undefined} */ (
        components.get(variantKey(variant))
      );
      if (component && readMark(component, 'drawing') === fingerprint(variant.shapes)) continue;
      if (component) {
        draw(component, variant.shapes, paintOf);
      } else {
        component = createVariant(variant, paintOf);
        set.appendChild(component);
      }
      markVariant(component, variant);
      changed = true;
    }
    return changed;
  }

  function createPage() {
    try {
      const page = figma.createPage();
      page.name = 'Terzicon';
      return page;
    } catch {
      return figma.currentPage; // the free plan limits the number of pages
    }
  }

  function createSheet() {
    const page = createPage();
    const right = page.children.map((node) => node.x + node.width + 80);
    const sheet = createStack('Icons', 'VERTICAL', 48);
    page.appendChild(sheet);
    sheet.x = Math.max(0, ...right);
    sheet.paddingTop = sheet.paddingBottom = sheet.paddingLeft = sheet.paddingRight = 40;
    sheet.cornerRadius = 16;
    markAsOwn(sheet, 'sheet', 'yes');
    return sheet;
  }

  /** Light ink needs dark paper. Paper that somebody painted stays. @param {string} ink */
  function choosePaper(ink) {
    const sheet = marked('sheet', 'FRAME').get('yes');
    if (!sheet) return;
    const [now] = Array.isArray(sheet.fills) ? sheet.fills : [];
    const written = readMark(sheet, 'paper');
    if (written && !(now?.type === 'SOLID' && toHex(now.color) === written)) return;
    const paper = lightOf(rgb(ink)) > 0.6 ? DARK_PAPER : LIGHT_PAPER;
    sheet.fills = [solid(paper)];
    writeMark(sheet, 'paper', paper);
  }

  /** Frame for the icons of one topic, made on first use. @param {string} topic */
  function shelfFor(topic) {
    const present = marked('topic', 'FRAME').get(topic);
    if (present) return present;
    const sheet = marked('sheet', 'FRAME').get('yes') || createSheet();
    const group = createStack(topic, 'VERTICAL', 16);
    sheet.appendChild(group);
    group.appendChild(createText(topic, TOPIC_FONT, 20));
    const shelf = plain(figma.createFrame(), 'Icons');
    group.appendChild(shelf);
    wrapAt(shelf, COLUMNS * CELL_WIDTH + (COLUMNS - 1) * 16, 16, 24);
    markAsOwn(shelf, 'topic', topic);
    return shelf;
  }

  /** @param {FrameNode | InstanceNode} node @param {Place} place  x and y of its middle */
  function putAt(node, { parent, x, y }) {
    parent.appendChild(node);
    if ('layoutMode' in parent && parent.layoutMode !== 'NONE') return;
    node.x = Math.round(x - node.width / 2);
    node.y = Math.round(y - node.height / 2);
  }

  /** Middle of the part of the screen that the window of the plugin leaves free. */
  function freeSpot() {
    const { center, bounds, zoom } = figma.viewport;
    const covered = (WINDOW_WIDTH + 24) / zoom;
    if (!bounds || bounds.width < covered * 1.3) return center;
    return { x: bounds.x + (covered + bounds.width) / 2, y: center.y };
  }

  /** Size for an icon that goes to the selection: in a tile it takes half of it. @param {number} least */
  function sizeInSelection(least) {
    const [one, ...more] = figma.currentPage.selection;
    if (!one || more.length || one.type === 'SECTION' || !canHold(one) || !isTile(one))
      return least;
    return Math.max(least, Math.round(one.width / 2));
  }

  /** @param {FrameNode | InstanceNode} node */
  function putNearSelection(node) {
    const { currentPage } = figma;
    const [selected, ...more] = currentPage.selection;
    const one = more.length ? undefined : selected;
    const placed = one && readMark(one, 'placed');
    if (one && one.type !== 'SECTION' && canHold(one)) {
      putAt(node, { parent: one, x: one.width / 2, y: one.height / 2 });
    } else if (one?.parent && canHold(one.parent) && (placed || one.parent.type !== 'PAGE')) {
      // Beside a text or a shape. The icon that was placed a moment ago is still selected too.
      const { parent } = one;
      parent.insertChild(parent.children.indexOf(one) + 1, node);
      node.x = Math.round(one.x + one.width + 16);
      node.y = Math.round(one.y + (one.height - node.height) / 2);
    } else {
      putAt(node, { parent: currentPage, ...freeSpot() });
    }
  }

  return {
    /** Names of the icons that this file already has. */
    listIcons: async () => [...(await findIcons()).keys()],

    /**
     * Adds icons as components, or updates those that are already in the file.
     * @param {Icon[]} icons @param {Colors} colors
     */
    async saveIcons(icons, colors) {
      const present = await findIcons();
      await Promise.all([LABEL_FONT, TOPIC_FONT].map((font) => figma.loadFontAsync(font)));
      const variables = await saveColors(colors);
      /** @type {PaintOf} */
      const paintOf = (role) =>
        figma.variables.setBoundVariableForPaint(solid(colors[role]), 'color', variables[role]);
      const result = { added: 0, updated: 0, same: 0 };
      for (const icon of icons) {
        const set = present.get(icon.name);
        if (!set) {
          createIcon(icon, shelfFor(icon.topic), paintOf);
          result.added++;
        } else {
          result[updateIcon(set, icon, paintOf) ? 'updated' : 'same']++;
        }
      }
      choosePaper(colors.ink);
      return result;
    },

    /**
     * One icon on the canvas: an instance when the file has the component, otherwise a plain drawing.
     * @param {Icon} icon
     * @param {{ state: string, size: number, colors: Colors, drawing?: Variant['shapes'], large?: Variant['shapes'], drop?: Drop }} options
     *   `drawing`: replaces the drawing of the state; `large`: the one for pictures. Both on the 24 unit grid
     *   without a drop the icon goes to the selection or to the middle of the screen
     */
    async insertIcon(icon, { state, size, colors, drawing, large, drop }) {
      const wantedState = drawing ? 'default' : state;
      const variant = icon.variants.find((one) => one.state === wantedState && one.size === size);
      if (!variant) throw new Error(`${icon.name} has no ${state} ${size}`);
      const set = (await findIcons()).get(icon.name);
      const component = set && originals(set.children, 'variant').get(variantKey(variant));
      const wanted = drop ? size : sizeInSelection(size);
      const own = large && wanted >= PICTURE ? large : drawing;
      let node;
      if (!own && component && component.type === 'COMPONENT') {
        node = component.createInstance();
      } else {
        node = plain(figma.createFrame(), icon.component);
        const drawnAt = own ? 24 : size;
        node.resize(drawnAt, drawnAt);
        node.lockAspectRatio();
        draw(node, own || variant.shapes, (role) => solid(colors[role]));
      }
      if (node.width !== wanted) node.resize(wanted, wanted); // the layers scale along
      writeMark(node, 'placed', icon.name);
      if (!drop) {
        putNearSelection(node);
      } else if (canHold(drop.parent)) {
        putAt(node, /** @type {Place} */ (drop));
      } else {
        putAt(node, { parent: figma.currentPage, x: drop.absoluteX, y: drop.absoluteY });
      }
      // Dark ink on dark paper cannot be seen, and a deep accent sinks into it.
      const paper = paperBehind(node.parent);
      const readable = {
        ink: inkFor(colors.ink, paper),
        accent: drawing && colors.accent ? accentFor(colors.accent, paper) : null,
      };
      for (const layer of node.children) {
        const [role] = layer.name.split(' ');
        const color = role === 'ink' || role === 'accent' ? readable[role] : null;
        if (color && layer.type === 'VECTOR') layer.fills = [solid(color)];
      }
      figma.currentPage.selection = [node];
      return { instance: node.type === 'INSTANCE' };
    },
  };
}
