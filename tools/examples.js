// Builds the shops in examples/, opens them in a browser and compares every icon on the page with its
// SVG file, pixel by pixel. The tests of the framework packages and check-examples.js use it.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { findBrowser, openBrowser } from '../packages/terzicon/src/measure/browser.js';
import { buildSet, seeThrough } from '../packages/terzicon/src/set/build-set.js';
import { setExports } from '../packages/terzicon/src/set/exports.js';
import { brands } from './brands.js';
import { loadCatalog } from './catalog.js';

const ROOT = fileURLToPath(new URL('../', import.meta.url));

export const hasBrowser = () => !!findBrowser();

/** Icons of every example in the order of the page: SVG file, or name and font-weight next to text. */
const BEFORE = [
  ...['menu', 'delivery text 400', 'search', 'cart', 'favorite'],
  ...['star-selected-16', 'star-selected-16', 'star-selected-16', 'star-half-16', 'star-16'],
  ...['cart text 600', 'support text 400', 'close-20'],
  ...['home-selected', 'categories', 'account-badge'],
];

/** After a click on the heart, on "Add to cart" and on "Account". */
const AFTER = Object.assign([...BEFORE], {
  3: 'cart-badge',
  4: 'favorite-selected',
  13: 'home',
  15: 'account-selected-badge',
});

/** The set of a made-up brand with four colors, installed as `terzicon` in a project. */
async function installBrandSet(project) {
  const folder = path.join(project, 'node_modules/terzicon');
  fs.mkdirSync(path.join(folder, 'bin'), { recursive: true });
  const { library: _library, ...catalog } = await loadCatalog();
  await buildSet({
    ...catalog,
    brand: brands.pebble,
    name: 'pebble',
    sectors: ['fashion'],
    folder,
  });
  const manifest = {
    name: 'terzicon',
    version: '0.0.0',
    type: 'module',
    exports: setExports('.'),
    sideEffects: ['*.css'],
  };
  fs.writeFileSync(path.join(folder, 'package.json'), JSON.stringify(manifest));
  const main = pathToFileURL(path.join(ROOT, 'packages/terzicon/src/cli/main.js')).href;
  const command = path.join(folder, 'bin/terzicon.js');
  fs.writeFileSync(
    command,
    `#!/usr/bin/env node
import { main } from ${JSON.stringify(main)};
process.exitCode = await main(process.argv.slice(2), { folder: ${JSON.stringify(folder)}, packageFile: ${JSON.stringify(path.join(folder, 'package.json'))} });
`,
    { mode: 0o755 },
  );
  fs.mkdirSync(path.join(project, 'node_modules/.bin'), { recursive: true });
  const bin = path.join(project, 'node_modules/.bin/terzicon');
  if (process.platform === 'win32') {
    fs.writeFileSync(`${bin}.cmd`, `@"${process.execPath}" "${command}" %*\r\n`);
  } else {
    fs.symlinkSync(command, bin);
  }
  return folder;
}

/**
 * A copy of the examples inside the repository, so that the frameworks can be found from there. Not in
 * node_modules, because svelte-check leaves out what is there.
 * @param {'plain' | 'brand'} kind
 */
export async function prepareExamples(kind) {
  const project = fs.mkdtempSync(path.join(ROOT, '.try-examples-'));
  fs.cpSync(path.join(ROOT, 'examples'), project, {
    recursive: true,
    filter: (file) => !['node_modules', 'dist', 'icons'].includes(path.basename(file)),
  });
  const set =
    kind === 'brand' ? await installBrandSet(project) : path.join(ROOT, 'packages/terzicon/dist');
  return { project, set, remove: () => fs.rmSync(project, { recursive: true, force: true }) };
}

export function run(folder, command, ...args) {
  const { status, stdout, stderr } = spawnSync(command, args, {
    cwd: folder,
    encoding: 'utf8',
    shell: process.platform === 'win32' && command !== process.execPath, // for npm.cmd
  });
  assert.equal(status, 0, `${command} ${args.join(' ')}\n${stdout}\n${stderr}`);
  return stdout;
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };

async function serve(folder) {
  const server = http.createServer((request, response) => {
    const { pathname } = new URL(request.url, 'http://localhost');
    const file = path.join(folder, pathname.endsWith('/') ? `${pathname}index.html` : pathname);
    if (!file.startsWith(folder) || !fs.existsSync(file)) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'text/plain' });
    response.end(fs.readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() };
}

const textSvgs = new Map();

/** SVG of an icon next to text, from `terzicon get`. */
function textSvg(set, name, weight) {
  const key = [set, name, weight].join();
  if (textSvgs.has(key)) return textSvgs.get(key);
  const folder = fs.mkdtempSync(path.join(ROOT, 'node_modules', '.svg-'));
  const main = pathToFileURL(path.join(ROOT, 'packages/terzicon/src/cli/main.js')).href;
  const names = JSON.stringify(['get', name, '--text', weight, '--out', folder]);
  const script = `import { main } from '${main}'; process.exitCode = await main(${names}, { folder: ${JSON.stringify(set)} });`;
  run(ROOT, process.execPath, '--input-type=module', '-e', script);
  textSvgs.set(key, fs.readFileSync(path.join(folder, `${name}.svg`), 'utf8'));
  fs.rmSync(folder, { recursive: true });
  return textSvgs.get(key);
}

/** Content of the SVG that an icon has to look like. The ink takes the color of the text there. */
function expectedSvg(set, wanted) {
  const { colors, text } = JSON.parse(fs.readFileSync(path.join(set, 'icons.json'), 'utf8'));
  const [name, , weight] = wanted.split(' ');
  const svg = weight
    ? textSvg(set, name, weight)
    : fs.readFileSync(path.join(set, 'svg', `${name}.svg`), 'utf8');
  // On a page the ink follows the text and the tint is see-through.
  const content = svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, '').replaceAll(colors.i, 'currentColor');
  return {
    content: colors.t ? content.replaceAll(colors.t, seeThrough(colors.t)) : content,
    em: weight ? text.em : null,
    size: Number(name.match(/-(16|20)$/)?.[1] || 24),
  };
}

/* These functions run inside the page. */

const findIcons = () => {
  // An inlined sprite is not an icon.
  window.shownIcons = [...document.querySelectorAll('svg:not([display]), terzicon-icon')];
  return window.shownIcons.map((icon) => {
    const svg = icon.shadowRoot?.querySelector('svg') || icon;
    const { x, y, width, height } = svg.getBoundingClientRect();
    return { x, y, width, height, fontSize: parseFloat(getComputedStyle(icon).fontSize) };
  });
};

const hideIcon = (index) => {
  window.shownIcons[index].style.visibility = 'hidden';
};

const showSvg = (index, { x, y, width, height }, content) => {
  const { color } = getComputedStyle(window.shownIcons[index]);
  const place = `position:absolute;z-index:9;left:${x + scrollX}px;top:${y + scrollY}px;color:${color}`;
  document.body.insertAdjacentHTML(
    'beforeend',
    `<svg id="expected" viewBox="0 0 24 24" width="${width}" height="${height}" style="display:block;${place}">${content}</svg>`,
  );
  return new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(() => resolve(true)));
  });
};

const restore = (index) => {
  document.querySelector('#expected').remove();
  window.shownIcons[index].style.visibility = '';
};

// The page asks for a font of macOS. Elsewhere another one takes its place, the line of the text falls
// between two pixels, and the edge of an icon beside it may be softer by a shade.
const SLACK = process.platform === 'darwin' ? 0 : 80;

const countDifferent = async (first, second) => {
  const read = async (png) => {
    const image = new Image();
    image.src = `data:image/png;base64,${png}`;
    await image.decode();
    const canvas = new OffscreenCanvas(image.width, image.height).getContext('2d');
    canvas.drawImage(image, 0, 0);
    return canvas.getImageData(0, 0, image.width, image.height).data;
  };
  const [a, b] = await Promise.all([read(first), read(second)]);
  if (a.length !== b.length) return Infinity;
  let different = 0;
  for (let i = 0; i < a.length; i += 4) {
    if ([0, 1, 2].some((channel) => a[i + channel] !== b[i + channel])) different++;
  }
  return different;
};

const waitForShop = async () => {
  for (let tries = 0; tries < 200; tries++) {
    if (document.querySelector('[data-action="account"]')) return true;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  return false;
};

const clickThrough = async () => {
  for (const name of ['favorite', 'buy', 'account']) {
    document.querySelector(`[data-action="${name}"]`).click();
  }
  await new Promise((resolve) => {
    requestAnimationFrame(() => requestAnimationFrame(resolve));
  });
};

const accessibleState = () => ({
  cart: document.querySelector('[data-action="cart"]').getAttribute('aria-label'),
  pressed: document.querySelector('[data-action="favorite"]').getAttribute('aria-pressed'),
  overflow: document.documentElement.scrollWidth > innerWidth,
});

async function compareIcons(page, set, expected) {
  const places = await page.evaluate(findIcons);
  assert.equal(places.length, expected.length, 'number of icons on the page');
  for (const [i, wanted] of expected.entries()) {
    const { content, em, size } = expectedSvg(set, wanted);
    const place = places[i];
    const side = em ? em * place.fontSize : size;
    assert.ok(
      Math.abs(place.width - side) < 0.1 && Math.abs(place.height - side) < 0.1,
      `${wanted}: ${place.width} by ${place.height} instead of ${side}`,
    );
    const clip = {
      x: Math.floor(place.x) - 1,
      y: Math.floor(place.y) - 1,
      width: Math.ceil(place.width) + 3,
      height: Math.ceil(place.height) + 3,
    };
    const shown = await page.screenshot(clip);
    await page.evaluate(hideIcon, i);
    const empty = await page.screenshot(clip);
    await page.evaluate(showSvg, i, place, content);
    const reference = await page.screenshot(clip);
    await page.evaluate(restore, i);
    assert.ok((await page.evaluate(countDifferent, shown, empty)) > 30, `${wanted}: nothing drawn`);
    const different = await page.evaluate(countDifferent, shown, reference);
    assert.ok(different <= SLACK, `${wanted}: ${different} pixels`);
  }
}

/**
 * Opens a built example, compares its icons, uses the page and compares again.
 * @param {object} options
 * @param {string} options.root   what the server serves
 * @param {string} [options.page]  folder of the page in it
 * @param {string} options.set     where the SVG files are
 * @returns {Promise<{ icons: number, picture: string }>} picture is a PNG in base64
 */
export async function checkExample({ root, page: place = '', set }) {
  const [server, browser] = await Promise.all([serve(root), openBrowser()]);
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 420, height: 720, scale: 2 });
    assert.equal(await page.goto(server.url + place), 200, `${place}index.html`);
    assert.ok(await page.evaluate(waitForShop), 'the shop did not appear');
    await compareIcons(page, set, BEFORE);
    assert.deepEqual(await page.evaluate(accessibleState), {
      cart: 'My cart, empty',
      pressed: 'false',
      overflow: false,
    });
    await page.evaluate(clickThrough);
    await compareIcons(page, set, AFTER);
    assert.deepEqual(await page.evaluate(accessibleState), {
      cart: 'My cart, 1 item',
      pressed: 'true',
      overflow: false,
    });
    return { icons: BEFORE.length + AFTER.length, picture: await page.screenshot() };
  } finally {
    await browser.close();
    server.close();
  }
}
