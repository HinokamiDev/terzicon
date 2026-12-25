// <terzicon-icon> and the sprite, on pages without a framework.
import assert from 'node:assert/strict';
import path from 'node:path';
import test, { after } from 'node:test';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';
import { build } from 'esbuild';
import { checkExample, hasBrowser, prepareExamples, run } from '../../../tools/examples.js';
import { openBrowser } from '../../terzicon/src/measure/browser.js';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url));
const skip = hasBrowser() ? false : 'no browser';
const PAGES = { element: 'element/', sprite: 'sprite/dist/' };

for (const kind of ['plain', 'brand']) {
  test(`pages without a framework look like the SVG files: ${kind} set`, { skip }, async (t) => {
    const { project, set, remove } = await prepareExamples(kind);
    t.after(remove);
    for (const [example, page] of Object.entries(PAGES)) {
      run(path.join(project, example), 'npm', 'run', 'build');
      const { icons } = await checkExample({ root: project, page, set });
      assert.equal(icons, 32);
    }
  });
}

const bundle = async (contents) => {
  const { outputFiles } = await build({
    stdin: { contents, resolveDir: ROOT },
    bundle: true,
    minify: true,
    write: false,
  });
  return outputFiles[0].text;
};
const code = await bundle(`import { define } from 'terzicon/element';
import { Cart, Favorite } from 'terzicon/drawings';
import { Cart as TextCart } from 'terzicon/drawings/text';
define([Cart]);
window.addMore = () => define([Favorite, TextCart]);`);

const browser = skip ? null : await openBrowser();
after(() => browser?.close());

/** Runs `use` in a page that has the web component. */
async function inPage(use) {
  const page = await browser.newPage();
  await page.evaluate((script) => {
    // Before the element is known, as a framework or a slow connection does it.
    document.body.innerHTML = '<terzicon-icon id="early" name="cart"></terzicon-icon>';
    document.querySelector('#early').badge = true;
    (0, eval)(script);
    window.add = (attributes) => {
      document.body.insertAdjacentHTML(
        'beforeend',
        `<terzicon-icon ${attributes}></terzicon-icon>`,
      );
      return document.body.lastElementChild;
    };
    window.drawn = (icon) => icon.shadowRoot.innerHTML;
  }, code);
  return page.evaluate(use);
}

test('only the chosen icons are in the bundle', async () => {
  const one = await bundle(`import { define } from 'terzicon/element';
import { Cart } from 'terzicon/drawings';
define([Cart]);`);
  assert.ok(!one.includes('favorite'));
  const size = zlib.gzipSync(one).length;
  assert.ok(size < 4400, `${size} bytes`);
});

test('on a server the element does nothing', async () => {
  const { define } = await import('terzicon/element');
  const { Cart } = await import('terzicon/drawings');
  assert.doesNotThrow(() => define([Cart]));
});

test('attributes and properties change the drawing', { skip }, async () => {
  const seen = await inPage(() => {
    const icon = window.add('name="cart"');
    const drawings = [window.drawn(icon)];
    for (const name of ['selected', 'badge']) {
      icon[name] = true;
      drawings.push(window.drawn(icon));
    }
    icon.size = 16;
    drawings.push(window.drawn(icon));
    icon.removeAttribute('size');
    icon.removeAttribute('selected');
    return {
      different: new Set(drawings).size,
      attributes: icon.outerHTML,
      early: window.drawn(document.querySelector('#early')) === window.drawn(icon),
    };
  });
  assert.deepEqual(seen, {
    different: 4,
    attributes: '<terzicon-icon name="cart" badge=""></terzicon-icon>',
    early: true,
  });
});

test('icons that arrive later appear', { skip }, async () => {
  const seen = await inPage(() => {
    const icons = [window.add('name="favorite"'), window.add('name="cart" weight="600"')];
    const before = icons.map(window.drawn);
    window.addMore();
    return { before, after: icons.map((icon) => window.drawn(icon).startsWith('<svg')) };
  });
  assert.deepEqual(seen, { before: ['', ''], after: [true, true] });
});

test('`animate` keeps its layers, so that CSS can move them', { skip }, async () => {
  const seen = await inPage(() => {
    const icon = window.add('name="cart" animate');
    const layer = icon.shadowRoot.querySelector('.terzicon-fill');
    const before = getComputedStyle(layer).transform;
    icon.selected = true;
    return {
      same: layer.isConnected,
      moved: getComputedStyle(layer).transform !== before,
      under: getComputedStyle(icon.shadowRoot.querySelector('.terzicon-under')).opacity,
    };
  });
  assert.deepEqual(seen, { same: true, moved: true, under: '0' });
});
