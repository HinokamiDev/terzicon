// Measures small local pages. Needs Chrome, Edge or Chromium.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import http from 'node:http';
import test, { after, before } from 'node:test';
import { findBrowser, openBrowser } from '../src/measure/browser.js';
import { explainQuestion, explainReason } from '../src/measure/explain.js';
import { measure } from '../src/measure/measure.js';
import { chooseSettings } from '../src/measure/settings.js';

const PAGE = `<!doctype html><title>Shop</title><style>
body { margin: 0; font: 16px Arial }
header { background: #fff; color: #123456; height: 80px }
a { color: inherit; margin: 20px; line-height: 80px }
button { background: #c2185b; color: #fff; border: 0; border-radius: 8px; height: 40px; width: 120px }
@media (prefers-color-scheme: dark) { header { background: #101010; color: #fafafa } }
</style><header><nav><a href="/a">Women</a><a href="/b">Men</a><a href="/c">Children</a></nav></header>
<main style="height: 900px">Products <button>Buy</button> <button>Add</button></main>`;

const skip = !findBrowser() && 'no browser on this computer';
let server;
let site;
let browser;

before(async () => {
  if (skip) return;
  server = http.createServer(({ url }, response) => {
    const status = { '/missing': 404, '/blocked': 403 }[url] || 200;
    response.writeHead(status, { 'content-type': 'text/html' });
    response.end(status === 200 ? PAGE : '');
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  site = `http://127.0.0.1:${server.address().port}`;
  browser = await openBrowser();
});
after(async () => {
  await browser?.close();
  server?.close();
});

const settle = 300;

test('color, accent, corner and weight come from the page', { skip }, async () => {
  const { brand, reasons, questions } = chooseSettings(
    await measure(browser, `${site}/`, { settle }),
  );
  assert.equal(brand.ink, '#123456');
  assert.equal(brand.accent, '#C2185B');
  assert.equal(brand.radius, 1.6); // 8 px on a button of 40
  assert.equal(brand.typeface.menuWeight, 400);
  for (const language of ['en', 'tr']) {
    for (const reason of reasons) assert.ok(explainReason(reason, language).length > 10);
    for (const question of questions) assert.match(explainQuestion(question, language), /\?$/);
  }
});

test('the theme of this computer does not matter', { skip }, async () => {
  const inkOf = async (theme) =>
    chooseSettings(await measure(browser, `${site}/`, { theme, settle })).brand.ink;
  assert.equal(await inkOf('light'), '#123456');
  assert.equal(await inkOf('dark'), '#FAFAFA');
});

test('each problem has its own name', { skip }, async () => {
  const fails = (url, code) => assert.rejects(measure(browser, url, { settle }), { code });
  await fails(`${site}/missing`, 'no-page');
  await fails(`${site}/blocked`, 'bot-check');
  await fails('https://no-such-site.invalid/', 'not-found');
});

test('a stopped command does not leave its browser behind', { skip }, async () => {
  const code = `import { openBrowser } from ${JSON.stringify(new URL('../src/measure/browser.js', import.meta.url).href)};
const browser = await openBrowser();
console.log(browser.pid);
setInterval(() => {}, 1000);`;
  const command = spawn(process.execPath, ['--input-type=module', '--eval', code]);
  // On a busy computer the browser may not start; without this the test would wait forever.
  const gone = once(command, 'exit').then(() => assert.fail('the browser did not start'));
  const [output] = await Promise.race([once(command.stdout, 'data'), gone]);
  gone.catch(() => {}); // later it ends because the test stops it
  const pid = Number(output);
  const isRunning = () => {
    try {
      return process.kill(pid, 0);
    } catch {
      return false;
    }
  };
  assert.ok(isRunning());
  command.kill('SIGTERM');
  await once(command, 'exit');
  for (let i = 0; i < 50 && isRunning(); i++) await new Promise((done) => setTimeout(done, 100));
  assert.ok(!isRunning());
});
