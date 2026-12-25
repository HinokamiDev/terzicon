// Runs the drawing part of the plugin against a small imitation of Figma, with every icon of the set.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { brands } from '../../../tools/brands.js';
import { loadCatalog } from '../../../tools/catalog.js';
import { buildSet } from '../../terzicon/src/set/build-set.js';
import { createLibrary } from '../src/library.js';
import { STATES, variantName } from '../src/names.js';
import {
  SET_FILES,
  drawingOf,
  forFigma,
  largeDrawingOf,
  readSet,
  statesOf,
} from '../src/read-set.js';
import { createFakeFigma } from './fake-figma.js';

const BASE = fileURLToPath(new URL('../../terzicon/dist/', import.meta.url));
const open = (folder) =>
  readSet(
    Object.fromEntries(
      SET_FILES.map((file) => [file, fs.readFileSync(path.join(folder, file), 'utf8')]),
    ),
  );

const base = open(BASE);
const draws = (set, names) =>
  set.icons.filter(({ name }) => !names || names.includes(name)).map((icon) => forFigma(set, icon));

async function buildBrand(t, name) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-figma-'));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  const { library: _library, ...catalog } = await loadCatalog();
  await buildSet({ ...catalog, brand: brands[name], name, sectors: ['cosmetics'], folder });
  return open(folder);
}

const setsOf = (figma) =>
  figma.root.findAllWithCriteria({
    types: ['COMPONENT_SET'],
    sharedPluginData: { namespace: 'terzicon', keys: ['icon'] },
  });
const everyNode = (node) => [node, ...(node.children || []).flatMap(everyNode)];

test('every icon becomes one component set with all its states and sizes', async () => {
  const { figma, variables } = createFakeFigma();
  const library = createLibrary(figma);
  const icons = draws(base);
  assert.deepEqual(await library.saveIcons(icons, base.colors), {
    added: base.icons.length,
    updated: 0,
    same: 0,
  });
  const sets = new Map(setsOf(figma).map((set) => [set.name, set]));
  assert.equal(sets.size, base.icons.length);
  assert.deepEqual(
    variables.map(({ name }) => name),
    ['ink'],
  );

  let drawings = 0;
  for (const icon of base.icons) {
    const set = sets.get(icon.component);
    const states = ['default', ...icon.states];
    assert.deepEqual(
      set.children.map(({ name }) => name).sort(),
      states.flatMap((state) => base.sizes.map((size) => variantName(state, size))).sort(),
    );
    for (const state of statesOf(icon)) {
      for (const size of base.sizes) {
        const component = set.children.find(({ name }) => name === variantName(state, size));
        const source = drawingOf(base, icon, state, size);
        assert.deepEqual([component.width, component.height], [size, size]);
        assert.equal(component.children.length, source.length);
        source.forEach(([role, data], i) => {
          const layer = component.children[i];
          assert.equal(layer.name, role);
          assert.equal(layer.fills[0].boundVariables.color.id, variables[0].id);
          // The layer covers the same part of the square as the shape does on the 24 unit grid.
          const xs = data
            .match(/-?\d*\.?\d+/g)
            .map(Number)
            .filter((_, at) => at % 2 === 0);
          assert.ok(Math.abs((layer.x * 24) / size - Math.min(...xs)) < 0.001, icon.name);
        });
        drawings++;
      }
    }
    for (const word of [icon.title.en, icon.title.tr, ...icon.words.en, ...icon.words.tr])
      assert.ok(set.description.includes(word), `${icon.name}: ${word}`);
  }
  const expected = base.icons.map((icon) => statesOf(icon).length * base.sizes.length);
  assert.equal(
    drawings,
    expected.reduce((sum, count) => sum + count),
  );
  assert.ok(everyNode(figma.root).every((node) => !node.clipsContent));
});

test('a second run adds nothing and keeps every component', async () => {
  const { figma, collections, variables } = createFakeFigma();
  const library = createLibrary(figma);
  const icons = draws(base);
  await library.saveIcons(icons, base.colors);
  const before = everyNode(figma.root).map(({ id }) => id);
  assert.deepEqual(await library.saveIcons(icons, base.colors), {
    added: 0,
    updated: 0,
    same: icons.length,
  });
  assert.deepEqual(
    everyNode(figma.root).map(({ id }) => id),
    before,
  );
  assert.deepEqual([collections.length, variables.length], [1, 1]);
  assert.equal((await library.listIcons()).length, icons.length);
});

test('another brand redraws the same components', async (t) => {
  const { figma, variables } = createFakeFigma();
  const library = createLibrary(figma);
  await library.saveIcons(draws(base, ['cart', 'favorite']), base.colors);
  const [cart] = setsOf(figma);
  const layer = cart.children[0].children[0];
  const ids = cart.children.map(({ id }) => id);
  // Somebody moved the component to another page and gave a layer their own color.
  const page = figma.createPage();
  page.appendChild(cart);
  const own = [{ type: 'SOLID', color: { r: 1, g: 0, b: 0 } }];
  layer.fills = own;

  for (const name of Object.keys(brands)) {
    const brand = await buildBrand(t, name);
    const icons = draws(brand, ['cart', 'favorite']);
    const cartIcon = brand.icons.find((icon) => icon.name === 'cart');
    assert.deepEqual(await library.saveIcons(icons, brand.colors), {
      added: 0,
      updated: 2,
      same: 0,
    });
    assert.equal(cart.parent, page);
    assert.deepEqual(
      cart.children.map(({ id }) => id),
      ids,
    );
    assert.ok(cart.children[0].children.includes(layer));
    assert.equal(layer.fills, own);
    assert.deepEqual(
      cart.children[0].children.map((child) => child.vectorPaths[0].data),
      drawingOf(brand, cartIcon, 'default', 24).map(([, data]) => data),
    );
    const ink = variables.find((variable) => variable.name === 'ink').valuesByMode.m;
    assert.equal(Math.round(ink.r * 255), parseInt(brand.colors.ink.slice(1, 3), 16));
    assert.ok(
      Object.keys(brand.colors).every((role) => variables.some((one) => one.name === role)),
    );
  }
  assert.equal(new Set(variables.map(({ name }) => name)).size, variables.length);
});

test('a missing state is added to an existing component', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  const [favorite] = draws(base, ['favorite']);
  const plain = favorite.variants.filter(({ state }) => state === 'default');
  await library.saveIcons([{ ...favorite, variants: plain }], base.colors);
  const [set] = setsOf(figma);
  const ids = set.children.map(({ id }) => id);
  assert.equal((await library.saveIcons([favorite], base.colors)).updated, 1);
  assert.equal(set.children.length, favorite.variants.length);
  assert.deepEqual(
    set.children.slice(0, 3).map(({ id }) => id),
    ids,
  );
});

test('a color changed in Figma is not written over', async () => {
  const { figma, variables } = createFakeFigma();
  const library = createLibrary(figma);
  const icons = draws(base, ['cart']);
  await library.saveIcons(icons, base.colors);
  const [ink] = variables;
  await library.saveIcons(icons, { ink: '#ff0000' });
  assert.equal(ink.valuesByMode.m.r, 1);
  const theirs = { type: 'VARIABLE_ALIAS', id: 'their color' };
  ink.setValueForMode('m', theirs);
  await library.saveIcons(icons, base.colors);
  assert.equal(ink.valuesByMode.m, theirs);
});

test('a copy of a component is left alone', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  await library.saveIcons(draws(base, ['cart']), base.colors);
  const [cart] = setsOf(figma);
  const copy = figma.combineAsVariants([figma.createComponent()], figma.currentPage);
  copy.marks = { ...cart.marks };
  figma.root.children.reverse();
  const { updated, same } = await library.saveIcons(draws(base, ['cart']), base.colors);
  assert.deepEqual([updated, same], [0, 1]);
  assert.equal(copy.children.length, 1);
});

test('one icon goes where the person expects it', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  const [cart] = draws(base, ['cart']);
  const options = { state: 'selected', size: 20, colors: base.colors };
  const page = figma.currentPage;

  assert.deepEqual(await library.insertIcon(cart, options), { instance: false });
  const [first] = page.selection;
  assert.deepEqual([first.name, first.width, first.x, first.y], ['Cart', 20, 490, 290]);

  await library.insertIcon(cart, options);
  const [second] = page.selection;
  assert.deepEqual([second.parent, second.x], [page, 526]);

  const toolbar = figma.createFrame();
  toolbar.layoutMode = 'HORIZONTAL';
  page.selection = [toolbar];
  await library.insertIcon(cart, options);
  await library.insertIcon(cart, options);
  assert.equal(toolbar.children.length, 2);

  // Dropped on another icon: it lands on the page, not inside that icon.
  await library.insertIcon(cart, {
    ...options,
    drop: { parent: first, x: 1, y: 1, absoluteX: 80, absoluteY: 90 },
  });
  assert.deepEqual([page.selection[0].parent, page.selection[0].x], [page, 70]);

  await library.saveIcons([cart], base.colors);
  assert.deepEqual(await library.insertIcon(cart, options), { instance: true });
  const [set] = setsOf(figma);
  const component = set.children.find(({ name }) => name === `State=${STATES.selected}, Size=20`);
  assert.equal(page.selection[0].description, component.id);
});

test('a plan without room for another page uses the open one', async () => {
  const { figma } = createFakeFigma({ pages: 1 });
  await createLibrary(figma).saveIcons(draws(base, ['cart']), base.colors);
  assert.equal(figma.root.children.length, 1);
  assert.equal(setsOf(figma).length, 1);
});

test('ink that cannot be seen on the paper changes, and nothing lands behind the window', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  const [icon] = draws(base);
  const options = { state: 'default', size: 24, colors: base.colors };
  const page = figma.currentPage;
  const inkOf = () => page.selection[0].children[0].fills[0].color;
  const paper = (color) => [{ type: 'SOLID', color }];

  page.backgrounds = paper({ r: 0.12, g: 0.12, b: 0.12 });
  await library.insertIcon(icon, options);
  assert.deepEqual(inkOf(), { r: 1, g: 1, b: 1 });
  page.selection = [];
  await library.insertIcon(icon, { ...options, colors: { ...base.colors, ink: '#ffd400' } });
  assert.notDeepEqual(inkOf(), { r: 1, g: 1, b: 1 }, 'yellow is seen well enough');

  page.selection = [];
  page.backgrounds = paper({ r: 0.9, g: 0.9, b: 0.9 });
  figma.viewport = {
    center: { x: 500, y: 300 },
    zoom: 1,
    bounds: { x: 0, y: 0, width: 1000, height: 600 },
  };
  await library.insertIcon(icon, options);
  assert.notDeepEqual(inkOf(), { r: 1, g: 1, b: 1 });
  assert.ok(page.selection[0].x > 404, 'right of the window');
});

test('icons with light ink stand on dark paper, unless somebody painted it', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  const icons = draws(base).slice(0, 2);
  const sheet = () => everyNode(figma.root).find((node) => node.name === 'Icons' && node.fills[0]);
  const paper = () => sheet().fills[0].color.r;
  await library.saveIcons(icons, base.colors);
  assert.equal(paper(), 1);
  await library.saveIcons(icons, { ink: '#FFFFFF' });
  assert.ok(paper() < 0.2);
  sheet().fills = [{ type: 'SOLID', color: { r: 0.5, g: 0.5, b: 0.5 } }];
  await library.saveIcons(icons, base.colors);
  assert.equal(paper(), 0.5);
});

test('two colors arrive as two layers, also when the file has the component', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  const [podcast] = draws(base, ['podcast']);
  const icon = base.icons.find(({ name }) => name === 'podcast');
  const colors = { ink: '#231F20', accent: '#B11F24' };
  await library.saveIcons([podcast], colors);
  const drawing = drawingOf(base, icon, 'two-tone', 24);
  const options = { state: 'two-tone', size: 24, colors, drawing };
  assert.deepEqual(await library.insertIcon(podcast, options), { instance: false });
  const names = figma.currentPage.selection[0].children.map(({ name }) => name);
  assert.deepEqual(names.sort(), ['accent', 'ink']);

  // On dark paper the outline turns white and the accent gets lighter, but stays red.
  const dark = figma.createFrame();
  dark.fills = [{ type: 'SOLID', color: { r: 0.137, g: 0.122, b: 0.125 } }];
  figma.currentPage.appendChild(dark);
  figma.currentPage.selection = [dark];
  await library.insertIcon(podcast, options);
  const colorOf = (role) =>
    figma.currentPage.selection[0].children.find(({ name }) => name === role).fills[0].color;
  assert.deepEqual(colorOf('ink'), { r: 1, g: 1, b: 1 });
  const { r, g, b } = colorOf('accent');
  assert.ok(r > 0.75 && r > g * 2.5 && r > b * 2.5, `${r} ${g} ${b}`);
});

test('an icon goes into a component of the person, or beside the selected text', async () => {
  const { figma } = createFakeFigma();
  const library = createLibrary(figma);
  const [cart] = draws(base, ['cart']);
  const options = { state: 'default', size: 24, colors: base.colors };
  const page = figma.currentPage;

  const tile = figma.createComponent();
  tile.resize(600, 600);
  page.appendChild(tile);
  page.selection = [tile];
  await library.insertIcon(cart, options);
  const [inside] = page.selection;
  assert.deepEqual([inside.parent, inside.width, inside.x], [tile, 300, 150]);

  // So large it is a picture: the drawing with the lighter line, even when the file has the component.
  inside.remove();
  await library.saveIcons([cart], base.colors);
  page.selection = [tile];
  const cartIcon = base.icons.find(({ name }) => name === 'cart');
  const large = largeDrawingOf(base, cartIcon, 'default');
  assert.deepEqual(await library.insertIcon(cart, { ...options, large }), { instance: false });
  assert.equal(page.selection[0].children[0].vectorPaths[0].data, large[0][1]);

  const button = figma.createFrame();
  page.appendChild(button);
  const text = figma.createText();
  button.appendChild(text);
  page.selection = [text];
  await library.insertIcon(cart, options);
  assert.deepEqual([button.children.length, button.children[1]], [2, page.selection[0]]);

  // The components of the set itself stay as they are.
  await library.saveIcons([cart], base.colors);
  const [set] = setsOf(figma);
  page.selection = [set.children[0]];
  const layers = set.children[0].children.length;
  await library.insertIcon(cart, options);
  assert.equal(set.children[0].children.length, layers);
});
