// Runs `terzicon adapt` on small local pages. Needs Chrome, Edge or Chromium.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import test, { after, before } from 'node:test';
import { fileURLToPath } from 'node:url';
import { findBrowser } from '../src/measure/browser.js';

const IS_WINDOWS = process.platform === 'win32'; // it does not run a script with #!

const COMMAND = fileURLToPath(new URL('../bin/terzicon.js', import.meta.url));
const skip = !findBrowser() && 'no browser on this computer';
const page = (accent) => `<!doctype html><title>Shop</title><style>
body { margin: 0; font: 16px Arial }
header { background: #fff; color: #123456; height: 80px }
button { background: ${accent}; color: #fff; border: 0; border-radius: 8px; height: 40px; width: 120px }
</style><header><nav><a>Women</a> <a>Men</a> <a>Children</a></nav></header>
<main>Products <button>Buy</button> <button>Add</button></main>`;

let server;
let host;
before(async () => {
  server = http.createServer(({ url }, response) => {
    response.writeHead(200, { 'content-type': 'text/html' });
    response.end(page(url.startsWith('/other') ? '#0a7a3c' : '#c2185b'));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  host = `127.0.0.1:${server.address().port}`;
});
after(() => server.close());

/** A folder of its own for each test, removed at the end. */
function workspace(t) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-adapt-'));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  const extra = {}; // environment variables of one test
  const run = (...args) =>
    new Promise((resolve) => {
      const env = {
        ...process.env,
        LANG: 'en_US.UTF-8',
        LC_ALL: '',
        TERZICON_WAIT: '300',
        ...extra,
      };
      execFile(process.execPath, [COMMAND, ...args], { cwd: folder, env }, (error, out, err) =>
        resolve({ code: error ? error.code : 0, out: out.trim(), error: err.trim() }),
      );
    });
  const file = (name) => path.join(folder, name);
  return {
    run,
    extra,
    path: file,
    adapt: (site, ...args) => run('adapt', site, '--sector', 'fashion', '--out', 'set', ...args),
    read: (name) => fs.readFileSync(file(name), 'utf8'),
    write(name, content) {
      fs.mkdirSync(path.dirname(file(name)), { recursive: true });
      fs.writeFileSync(file(name), content);
    },
    exists: (name) => fs.existsSync(file(name)),
    brand: () => JSON.parse(fs.readFileSync(file('set/brand.json'), 'utf8')),
  };
}

// Every test opens browsers. A small Windows runner chokes on a dozen at once: one of them then does
// not measure in time, and the test after it finds an empty folder.
const options = { skip, concurrency: IS_WINDOWS ? 3 : true };

test('adapt', options, async (t) => {
  await Promise.all([
    t.test('adds combinations and keeps them in later runs', async (t) => {
      const { adapt, run, read, brand, exists } = workspace(t);
      const site = `http://${host}/`;
      const { code, out } = await adapt(site, '--add', 'umbrella+off, store+lock, package+check');
      assert.equal(code, 0);
      assert.match(out, /Added: umbrella-off, store-lock, delivered/);
      assert.deepEqual(brand().added, ['umbrella-off', 'store-lock', 'delivered']);
      assert.match(read('set/react/index.js'), /export const UmbrellaOff = /);
      assert.ok(exists('set/svg/store-lock-selected-16.svg'));
      const icons = JSON.parse(read('set/icons.json')).icons;
      const { label, sign } = icons.find(({ name }) => name === 'store-lock');
      assert.deepEqual([label.en, label.tr, sign], ['Store, locked', 'Mağaza, kilitli', 'lock']);

      const again = await run('adapt', site, '--out', 'set', '--add', 'card+off');
      assert.equal(again.code, 0);
      assert.deepEqual(brand().added.slice(-2), ['delivered', 'card-off']);
      assert.ok(exists('set/svg/umbrella-off-24.svg') || exists('set/svg/umbrella-off.svg'));

      const wrong = await run('adapt', site, '--out', 'set', '--add', 'clock+off, peacock+off');
      assert.equal(wrong.code, 1);
      assert.match(wrong.error, /clock\+cross[\s\S]*peacock\+off/);
    }),
    t.test('leaves the folder of another project alone', async (t) => {
      const { adapt, read, write } = workspace(t);
      write('set/brand.json', '{"company":"ACME"}');
      write('set/package.json', '{"name":"mine"}');
      write('set/react/App.jsx', 'mine');
      const { code, error } = await adapt(`http://${host}/`);
      assert.equal(code, 1);
      assert.match(error, /was not made by this command/);
      assert.equal(read('set/react/App.jsx'), 'mine');
      assert.equal(read('set/package.json'), '{"name":"mine"}');
    }),

    t.test('says that nothing was measured, and measures the next time', async (t) => {
      const { adapt, brand, extra } = workspace(t);
      extra.CHROME_PATH = process.execPath; // starts, and is no browser
      const { code, error } = await adapt(`http://${host}/`, '--ink', '#231F20');
      assert.equal(code, 0);
      assert.match(error, /Corners and line weight are the plain ones/);
      delete extra.CHROME_PATH;
      await adapt(`http://${host}/`);
      assert.ok(!brand().reasons.some(({ id }) => id === 'by-hand'));
      assert.equal(brand().override.ink, '#231F20');
    }),

    t.test('does not wait for a browser that hangs', { skip: IS_WINDOWS }, async (t) => {
      const { adapt, extra, write, path: at } = workspace(t);
      write('browser', '#!/bin/sh\ntrap "" TERM\nwhile :; do sleep 1; done\n');
      fs.chmodSync(at('browser'), 0o755);
      Object.assign(extra, { CHROME_PATH: at('browser'), TERZICON_START: '500' });
      const { code, error } = await adapt(`http://${host}/`);
      assert.equal(code, 1);
      assert.match(error, /The browser did not start/);
    }),

    t.test('tries a slow browser a second time', { skip: IS_WINDOWS }, async (t) => {
      const { adapt, extra, write, path: at, brand } = workspace(t);
      // The first start hangs, the second one is the real browser.
      const script = `#!/bin/sh\nif [ -e "${at('tried')}" ]; then exec "${findBrowser()}" "$@"; fi\n: > "${at('tried')}"\nsleep 60\n`;
      write('browser', script);
      fs.chmodSync(at('browser'), 0o755);
      // It waits as long as it always does: a busy computer needs that for the real browser.
      Object.assign(extra, { CHROME_PATH: at('browser') });
      const { code } = await adapt(`http://${host}/`);
      assert.equal(code, 0);
      assert.ok(!brand().reasons.some(({ id }) => id === 'by-hand'));
    }),

    t.test('stops at a brand.json it cannot read', async (t) => {
      const { adapt, read, write } = workspace(t);
      write('set/brand.json', '{ broken');
      const { code, error } = await adapt(`http://${host}/`);
      assert.equal(code, 1);
      assert.doesNotMatch(error, /at .*\.js:\d+/, 'a person gets a sentence, not a stack trace');
      assert.equal(read('set/brand.json'), '{ broken');
    }),

    t.test('does not mix two sites in one folder', async (t) => {
      const { adapt, brand } = workspace(t);
      const first = await adapt(`http://${host}/`, '--accent', '#ff0000');
      assert.equal(first.code, 0, first.error);
      const { code, error } = await adapt(`http://${host}/other/`);
      assert.equal(code, 1);
      assert.match(error, /--name/);
      assert.equal(brand().site, `http://${host}/`);
    }),

    t.test('keeps names, passwords and tokens out of the files', async (t) => {
      const { adapt, brand, read } = workspace(t);
      const { code, out } = await adapt(`http://ann:secret@${host}/?token=abc#top`);
      assert.equal(code, 0, out);
      assert.equal(brand().site, `http://${host}/`);
      for (const name of ['brand.json', 'README.md', 'package.json']) {
        assert.doesNotMatch(read(`set/${name}`), /secret|abc|ann:/);
      }
    }),

    t.test('remembers what was chosen by hand, and says so', async (t) => {
      const { adapt, run, brand, read } = workspace(t);
      const first = await adapt(`http://${host}/`, '--corner', '3', '--accent', '#00573f');
      assert.match(first.out, /corner 3: chosen by hand/);
      assert.doesNotMatch(first.out, /% of button height/);
      assert.match(read('set/svg/cart-selected.svg'), /#00573F/);
      // The second run needs neither the sector nor the settings again.
      const second = await run('adapt', `http://${host}/`, '--out', 'set', '--weight', '1.5');
      assert.equal(second.code, 0, second.error);
      assert.deepEqual(brand().override, { accent: '#00573F', corner: 3, weight: 1.5 });
      assert.deepEqual(brand().sectors, ['fashion']);
    }),

    t.test('works on its own afterwards, with a license', async (t) => {
      const { adapt, run, exists, read, brand } = workspace(t);
      const { out } = await adapt(`http://${host}/`);
      assert.match(out, /^\d+ of \d+ icons ready/m);
      assert.ok(exists('set/LICENSE'));
      assert.ok(brand().version);
      assert.match(read('set/README.md'), /LICENSE/);
      const found = await run('search', 'cart');
      assert.match(found.out, /^cart /);
    }),

    t.test('measures again only when asked, or for another theme', async (t) => {
      const { adapt } = workspace(t);
      await adapt(`http://${host}/`);
      assert.doesNotMatch((await adapt(`http://${host}/`)).error, /Measuring/);
      assert.match((await adapt(`http://${host}/`, '--refresh')).error, /Measuring/);
      assert.match((await adapt(`http://${host}/`, '--theme', 'dark')).error, /Measuring/);
      assert.equal((await adapt(`http://${host}/`, '--theme', 'purple')).code, 2);
    }),

    t.test('gives all icons for --sector all', async (t) => {
      const { run } = workspace(t);
      const { out } = await run('adapt', `http://${host}/`, '--sector', 'all', '--out', 'set');
      const [, count, total] = out.match(/^(\d+) of (\d+) icons/m);
      assert.equal(count, total);
    }),

    t.test('has a type weight for every font weight of the page', async (t) => {
      const { adapt, brand } = workspace(t);
      await adapt(`http://${host}/`);
      const { stems } = brand().brand.typeface;
      assert.deepEqual(Object.keys(stems), ['300', '400', '500', '600', '700']);
      assert.ok(stems[700] > stems[400]);
    }),
  ]);
});
