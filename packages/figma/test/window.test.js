// Opens the built plugin in the browser of this computer, with the imitation of Figma behind it.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test, { after, before } from 'node:test';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'esbuild';
import { brands } from '../../../tools/brands.js';
import { loadCatalog } from '../../../tools/catalog.js';
import { openBrowser } from '../../terzicon/src/measure/browser.js';
import { buildSet } from '../../terzicon/src/set/build-set.js';
import { SET_FILES, readSet } from '../src/read-set.js';

const at = (file) => fileURLToPath(new URL(file, import.meta.url));
const read = (file) => fs.readFileSync(file, 'utf8');
const plainSet = () =>
  readSet(
    Object.fromEntries(SET_FILES.map((file) => [file, read(at(`../../terzicon/dist/${file}`))])),
  );
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-window-'));
let browser;
let brandFiles;

before(async () => {
  execFileSync(process.execPath, [at('../build.js')]);
  const { outputFiles } = await build({
    entryPoints: [at('stage.js')],
    bundle: true,
    write: false,
    format: 'iife',
    globalName: 'stage',
    define: {
      PLUGIN_CODE: JSON.stringify(read(at('../dist/code.js'))),
      PLUGIN_WINDOW: JSON.stringify(read(at('../dist/ui.html'))),
    },
  });
  fs.writeFileSync(path.join(folder, 'stage.js'), outputFiles[0].text);
  fs.writeFileSync(
    path.join(folder, 'index.html'),
    '<!doctype html><meta charset="utf-8"><body style="margin:0"><script src="stage.js"></script>',
  );
  const { library: _library, ...catalog } = await loadCatalog();
  const set = path.join(folder, 'terzicon-pebble');
  await buildSet({
    ...catalog,
    brand: brands.pebble,
    name: 'pebble',
    sectors: ['cosmetics'],
    folder: set,
  });
  brandFiles = Object.fromEntries(
    SET_FILES.map((file) => [`project/terzicon-pebble/${file}`, read(path.join(set, file))]),
  );
  browser = await openBrowser();
});
after(async () => {
  await browser?.close();
  fs.rmSync(folder, { recursive: true, force: true });
});

async function openPlugin(options) {
  const page = await browser.newPage();
  await page.setViewport({ width: options?.width || 380, height: 620, scale: 2 });
  await page.goto(pathToFileURL(path.join(folder, 'index.html')).href);
  await page.evaluate(async (start) => {
    globalThis.plugin = globalThis.stage.start(start);
    await globalThis.plugin.until(() => globalThis.plugin.names().length > 0, 'icons');
  }, options || {});
  const { SCREENSHOTS } = process.env;
  page.picture = async (name) => {
    if (!SCREENSHOTS) return;
    fs.writeFileSync(path.join(SCREENSHOTS, `${name}.png`), await page.screenshot(), 'base64');
  };
  return page;
}

test('it opens with the plain set and finds icons in everyday words', async () => {
  const page = await openPlugin();
  await page.picture('plain');
  const found = await page.evaluate(async () => {
    const { plugin } = globalThis;
    const names = plugin.names().length;
    const answers = {};
    for (const query of ['where is my order', 'kargom nerede', 'chevron.right', 'giraffe']) {
      plugin.change('#search', query);
      answers[query] = [plugin.names()[0], plugin.text('#results')];
    }
    plugin.change('#search', '');
    plugin.change('#state', 'badge');
    return { names, answers, badges: plugin.names().length, name: plugin.text('#set-name') };
  });
  const base = plainSet();
  assert.equal(found.names, base.icons.length);
  assert.equal(found.badges, base.icons.filter(({ states }) => states.includes('badge')).length);
  assert.equal(found.answers['where is my order'][0], 'track-order');
  assert.equal(found.answers['kargom nerede'][0], 'track-order');
  assert.equal(found.answers['chevron.right'][0], 'chevron-right');
  assert.match(found.answers.giraffe[1], /not drawn yet/i);
  await page.close();
});

test('no icon shows up twice, and guesses stay few', async () => {
  const page = await openPlugin();
  const found = await page.evaluate(() => {
    const { plugin } = globalThis;
    const names = plugin.names();
    const search = (query) => {
      plugin.change('#search', query);
      return plugin.names();
    };
    return { names, bag: search('alışveriş poşeti'), guesses: search('terzş') };
  });
  assert.ok(found.names.includes('cart') && found.names.includes('cart-wheels'));
  for (const twin of ['cart-bag', 'favorite-heart']) assert.ok(!found.names.includes(twin), twin);
  assert.equal(found.bag[0], 'cart');
  assert.ok(found.guesses.length > 0 && found.guesses.length <= 8);
  await page.close();
});

test('a click and a drag add one icon, a bulk run adds them all and then nothing', async () => {
  const page = await openPlugin();
  const result = await page.evaluate(async () => {
    const { plugin } = globalThis;
    const { currentPage } = plugin.figma;
    plugin.change('#size', '20');
    plugin.one('.icon[data-name="cart"]').click();
    await plugin.until(() => /added/.test(plugin.text('#message')), 'the click');
    const clicked = currentPage.selection[0];

    const icon = plugin.one('.icon[data-name="home"]');
    const { DragEvent } = icon.ownerDocument.defaultView;
    const view = icon.ownerDocument.defaultView;
    const drop = () =>
      icon.dispatchEvent(
        new DragEvent('dragend', { bubbles: true, clientX: 300, clientY: 90, view }),
      );
    // A window without frames in it is how Figma marks a drop inside the plugin: nothing happens.
    drop();
    await new Promise((resolve) => setTimeout(resolve, 100));
    const ignored = currentPage.selection[0] === clicked;
    icon.ownerDocument.body.append(icon.ownerDocument.createElement('iframe'));
    drop();
    await plugin.until(() => currentPage.selection[0] !== clicked, 'the drop');
    const dropped = currentPage.selection[0];
    await plugin.until(() => /Home/.test(plugin.text('#message')), 'the message about the drop');

    const run = async () => {
      plugin.one('#save').click();
      await plugin.until(() => plugin.one('#saving').hidden, 'the bulk run');
      return plugin.text('#message');
    };
    plugin.one('.choose[data-name="cart"]').click();
    plugin.one('.choose[data-name="home"]').click();
    const label = plugin.text('#save');
    const two = await run();
    const afterTwo = plugin.text('#save');
    plugin.one('#clear').click();
    const all = await run();
    const ids = plugin.sets().map(({ id }) => id);
    const again = await run();
    const sameIds = plugin.sets().every(({ id }, i) => id === ids[i]);
    const button = plugin.text('#save');
    return {
      clicked: [clicked.name, clicked.width],
      ignored,
      dropped: [dropped.name, dropped.x, dropped.y],
      label,
      two,
      afterTwo,
      all,
      again,
      sameIds,
      sets: ids.length,
      button,
    };
  });
  await page.picture('saved');
  const { length } = plainSet().icons;
  assert.deepEqual(result, {
    clicked: ['Cart', 20],
    ignored: true,
    dropped: ['Home', 290, 80],
    label: 'Add 2 components',
    two: '2 added.',
    afterTwo: 'Update 2 components',
    all: `${length - 2} added, 2 already up to date.`,
    again: `${length} already up to date.`,
    sameIds: true,
    sets: length,
    button: `Update all ${length} components`,
  });
  await page.close();
});

test('the set of a brand opens from its folder and comes back the next time', async () => {
  const page = await openPlugin();
  const first = await page.evaluate(async (files) => {
    const { plugin } = globalThis;
    plugin.chooseFolder({ 'project/readme.md': 'hello' });
    await plugin.until(() => /no set/.test(plugin.text('#message')), 'the refusal');
    plugin.chooseFolder({ 'project/node_modules/x/icons.json': '{}', ...files });
    await plugin.until(() => plugin.text('#set-name') === 'pebble' && plugin.memory.set, 'the set');
    const fills = new Set(plugin.all('.icon path').map((path) => path.getAttribute('fill')));
    plugin.one('.choose[data-name="cart"]').click();
    plugin.one('#save').click();
    await plugin.until(() => plugin.sets().length === 1, 'the component');
    plugin.change('#search', 'direksiyon');
    return {
      fills: [...fills],
      variables: plugin.variables.map(({ name }) => name),
      elsewhere: plugin.text('#results'),
      size: plugin.memory.set.length,
    };
  }, brandFiles);
  const colors = Object.values(JSON.parse(brandFiles['project/terzicon-pebble/icons.json']).colors);
  assert.ok(first.fills.length > 1 && first.fills.every((fill) => colors.includes(fill)));
  assert.ok(first.variables.includes('ink') && first.variables.includes('accent'));
  assert.match(first.elsewhere, /another sector/);
  assert.ok(first.size < 5_000_000, 'Figma keeps at most 5 MB for a plugin');
  await page.evaluate(() => globalThis.plugin.change('#search', ''));
  await page.picture('brand');

  const second = await page.evaluate(async () => {
    const { set } = globalThis.plugin.memory;
    const again = globalThis.stage.start({ saved: set });
    await again.until(() => again.names().length > 0, 'icons');
    const name = again.text('#set-name');
    again.one('#plain').click();
    await again.until(() => again.text('#set-name') !== name && !again.memory.set, 'the plain set');
    again.one('#language').click();
    const turkish = [again.text('#set-name'), again.text('h2')];
    await again.until(() => again.memory.language === 'tr', 'the language');
    const third = globalThis.stage.start({ language: 'tr' });
    await third.until(() => third.names().length > 0, 'icons');
    return [name, ...turkish, third.text('h2')];
  });
  assert.deepEqual(second, ['pebble', 'Markasız set', 'Sepet ve ürün', 'Sepet ve ürün']);
  await page.close();
});

test('dark theme and a narrow window keep everything in view', async () => {
  for (const width of [380, 300]) {
    const page = await openPlugin({ dark: true, width });
    const wide = await page.evaluate(() => {
      const { plugin } = globalThis;
      plugin.one('#language').click();
      const { documentElement } = plugin.one('body').ownerDocument;
      return documentElement.scrollWidth - documentElement.clientWidth;
    });
    await page.picture(`turkish-${width}`);
    assert.equal(wide, 0, `${width} pixels`);
    await page.close();
  }
});
