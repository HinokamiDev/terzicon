// The part of Figma's plugin API that this plugin uses, small enough to read. It behaves the way the
// real one did when it was tried: a path is measured from where its layer is, a page has no width, and
// a property that does not exist throws.
let lastId = 0;

class FakeNode {
  constructor(type) {
    this.id = `1:${++lastId}`;
    this.type = type;
    this.name = type;
    this.parent = null;
    this.marks = {};
  }
  getSharedPluginData(namespace, key) {
    return this.marks[`${namespace}/${key}`] || '';
  }
  setSharedPluginData(namespace, key, value) {
    this.marks[`${namespace}/${key}`] = value;
  }
  remove() {
    this.parent.children = this.parent.children.filter((child) => child !== this);
    this.parent = null;
  }
}

class FakeLayer extends FakeNode {
  x = 0;
  y = 0;
  width = 100;
  height = 100;
  fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
  strokes = [];
  constraints = { horizontal: 'MIN', vertical: 'MIN' };
  layoutSizingHorizontal = 'FIXED';
  aspectRatioLocked = false;
  resize(width, height) {
    Object.assign(this, { width, height });
  }
  lockAspectRatio() {
    this.aspectRatioLocked = true;
  }
}

const withChildren = (Base) =>
  class extends Base {
    children = [];
    insertChild(index, node) {
      if (node.parent) node.remove();
      this.children.splice(index, 0, node);
      node.parent = this;
    }
    appendChild(node) {
      if (node.parent) node.remove();
      this.insertChild(this.children.length, node);
    }
    findAllWithCriteria({ types, sharedPluginData: { namespace, keys } }) {
      return this.children.flatMap((child) => [
        ...(types.includes(child.type) &&
        keys.some((key) => child.getSharedPluginData(namespace, key))
          ? [child]
          : []),
        ...(child.children
          ? child.findAllWithCriteria({ types, sharedPluginData: { namespace, keys } })
          : []),
      ]);
    }
  };

class FakePage extends withChildren(FakeNode) {
  backgrounds = [];
  selection = [];
}

class FakeFrame extends withChildren(FakeLayer) {
  clipsContent = true;
  cornerRadius = 0;
  layoutMode = 'NONE';
  layoutWrap = 'NO_WRAP';
  primaryAxisSizingMode = 'FIXED';
  counterAxisSizingMode = 'FIXED';
  counterAxisAlignItems = 'MIN';
  itemSpacing = 0;
  counterAxisSpacing = 0;
  paddingTop = 0;
  paddingRight = 0;
  paddingBottom = 0;
  paddingLeft = 0;
  description = '';
}

class FakeComponent extends FakeFrame {
  createInstance() {
    const instance = seal(new FakeFrame('INSTANCE'));
    instance.resize(this.width, this.height);
    instance.name = this.parent.name;
    instance.description = this.id;
    return instance;
  }
}

class FakeVector extends FakeLayer {
  strokes = [{ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }];
  paths = [];
  get vectorPaths() {
    return this.paths;
  }
  set vectorPaths(paths) {
    const numbers = paths.flatMap(({ data }) => data.match(/-?\d*\.?\d+/g).map(Number));
    const [xs, ys] = [0, 1].map((side) => numbers.filter((_, i) => i % 2 === side));
    this.paths = paths;
    this.x += Math.min(...xs);
    this.y += Math.min(...ys);
    this.resize(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  }
}

class FakeText extends FakeLayer {
  fontName = { family: 'Inter', style: 'Regular' };
  fontSize = 12;
  textAlignHorizontal = 'LEFT';
  text = '';
  constructor(type, loaded) {
    super(type);
    this.loaded = loaded;
  }
  set characters(text) {
    const font = `${this.fontName.family} ${this.fontName.style}`;
    if (!this.loaded.has(font))
      throw new Error(`Cannot write to node with unloaded font "${font}"`);
    this.text = text;
  }
  get characters() {
    return this.text;
  }
}

const seal = Object.seal;
const pageOf = (node) => (!node || node.type === 'PAGE' ? node : pageOf(node.parent));

export function createFakeFigma({ pages = Infinity } = {}) {
  const root = seal(new (withChildren(FakeNode))('DOCUMENT'));
  const fonts = new Set();
  const collections = [];
  const variables = [];
  let loaded = false;
  const make = (Type, type) => () => {
    const node = seal(new Type(type, fonts));
    figma.currentPage.appendChild(node);
    return node;
  };
  const figma = {
    root: {
      get children() {
        return root.children;
      },
      findAllWithCriteria(criteria) {
        if (!loaded) throw new Error('Call figma.loadAllPagesAsync first');
        return root.findAllWithCriteria(criteria);
      },
    },
    currentPage: null,
    viewport: { center: { x: 500, y: 300 } },
    loadAllPagesAsync: async () => void (loaded = true),
    loadFontAsync: async ({ family, style }) => void fonts.add(`${family} ${style}`),
    createPage() {
      if (root.children.length >= pages)
        throw new Error('The Starter plan only comes with 3 pages');
      const page = seal(new FakePage('PAGE'));
      root.appendChild(page);
      return page;
    },
    createFrame: make(FakeFrame, 'FRAME'),
    createComponent: make(FakeComponent, 'COMPONENT'),
    createVector: make(FakeVector, 'VECTOR'),
    createText: make(FakeText, 'TEXT'),
    combineAsVariants(components, parent) {
      if (components.some((component) => pageOf(component) !== pageOf(parent))) {
        throw new Error('Grouped nodes must be in the same page as the parent');
      }
      const set = seal(new FakeFrame('COMPONENT_SET'));
      parent.appendChild(set);
      for (const component of components) set.appendChild(component);
      return set;
    },
    variables: {
      getLocalVariableCollectionsAsync: async () => [...collections],
      getLocalVariablesAsync: async () => [...variables],
      createVariableCollection(name) {
        const collection = seal(
          Object.assign(new FakeNode('COLLECTION'), { name, defaultModeId: 'm' }),
        );
        collections.push(collection);
        return collection;
      },
      createVariable(name, collection) {
        const variable = Object.assign(new FakeNode('VARIABLE'), {
          name,
          variableCollectionId: collection.id,
          valuesByMode: { m: { r: 1, g: 1, b: 1, a: 1 } },
          scopes: ['ALL_SCOPES'],
          codeSyntax: {},
          setVariableCodeSyntax(platform, text) {
            this.codeSyntax[platform] = text;
          },
          setValueForMode(mode, value) {
            this.valuesByMode[mode] = value;
          },
        });
        variables.push(seal(variable));
        return variable;
      },
      setBoundVariableForPaint: (paint, field, { id }) => ({
        ...paint,
        boundVariables: { [field]: { type: 'VARIABLE_ALIAS', id } },
      }),
    },
  };
  figma.currentPage = figma.createPage();
  return { figma, collections, variables };
}
