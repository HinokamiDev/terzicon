// Forced colors, such as the high contrast themes of Windows, take away shadows and backgrounds. The
// choice, the edges of buttons and the icons must still be there (WCAG 2.2: 1.4.1, 1.4.11).
//
// The browser of the measuring tool has no such setting, so this check starts its own and talks to
// it directly.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { findBrowser } from '../../packages/terzicon/src/measure/browser.js';
import { serveSite, wait } from './with-site.js';

const PAGES = ['/', '/tr/', '/icons/', '/icons/cart/'];

function findProblems() {
  const problems = [];
  const isShown = (element) => element.checkVisibility({ visibilityProperty: true });
  const edgeOf = (element) => {
    const { borderTopWidth, borderTopStyle, borderTopColor } = getComputedStyle(element);
    return borderTopStyle === 'none' ? '' : `${borderTopWidth} ${borderTopColor}`;
  };
  const isChosen = (element) =>
    element.matches('[aria-pressed=true]') || !!element.querySelector(':checked');
  for (const group of ['#sectors label', '#brands label', '.chips button']) {
    const all = [...document.querySelectorAll(group)].filter(isShown);
    if (!all.length) continue;
    const chosen = all.find(isChosen);
    const other = all.find((element) => !isChosen(element));
    if (!chosen || edgeOf(chosen) === edgeOf(other)) problems.push(`${group}: choice not visible`);
  }
  for (const button of document.querySelectorAll('button')) {
    if (isShown(button) && !parseFloat(getComputedStyle(button).borderTopWidth)) {
      problems.push(`no edge: ${button.textContent.trim().slice(0, 20) || button.className}`);
    }
  }
  const text = getComputedStyle(document.body).color;
  for (const selector of ['#set', '.tiles', '#sectors', '.top-search']) {
    const shape = document.querySelector(`${selector} [stroke*='--icon-ink']`);
    if (!shape) continue;
    const { stroke } = getComputedStyle(shape);
    if (stroke !== text) problems.push(`${selector}: icons are ${stroke}, text is ${text}`);
  }
  return problems;
}

/** Opens a browser with one page and returns how to send it commands. */
async function openPage() {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-check-'));
  const flags = ['--headless=new', '--remote-debugging-port=0', '--no-first-run'];
  const child = spawn(findBrowser(), [...flags, `--user-data-dir=${profile}`, 'about:blank'], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  const address = await new Promise((resolve) => {
    let output = '';
    child.stderr.on('data', (data) => {
      output += data;
      const match = output.match(/DevTools listening on (ws:\S+)/);
      if (match) resolve(match[1]);
    });
  });
  const pages = await (await fetch(`http://${new URL(address).host}/json/list`)).json();
  const { webSocketDebuggerUrl } = pages.find(({ type }) => type === 'page');
  const socket = new WebSocket(webSocketDebuggerUrl);
  await new Promise((resolve) => (socket.onopen = resolve));
  const waiting = new Map();
  socket.onmessage = ({ data }) => {
    const { id, result } = JSON.parse(data);
    waiting.get(id)?.(result);
  };
  let last = 0;
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      waiting.set(++last, resolve);
      socket.send(JSON.stringify({ id: last, method, params }));
    });
  const close = async () => {
    const closed = new Promise((resolve) => child.once('exit', resolve));
    send('Browser.close');
    await closed;
    socket.close();
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  };
  return { send, close };
}

const { site, stop } = await serveSite();
const { send, close } = await openPage();
const problems = [];
let count = 0;
for (const theme of ['light', 'dark']) {
  const features = [
    { name: 'forced-colors', value: 'active' },
    { name: 'prefers-color-scheme', value: theme },
  ];
  await send('Emulation.setEmulatedMedia', { features });
  for (const address of PAGES) {
    await send('Page.navigate', { url: site + address });
    await wait(900);
    const { result } = await send('Runtime.evaluate', {
      expression: `(${findProblems})()`,
      returnByValue: true,
    });
    problems.push(...result.value.map((text) => `${address} ${theme}: ${text}`));
    count++;
  }
}
await close();
stop();
for (const problem of problems.slice(0, 30)) console.log(problem);
console.log(`${count} views; ${problems.length} problems`);
process.exitCode = problems.length ? 1 : 0;
