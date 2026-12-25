// Opens the finished site and a browser for a check, and closes both afterwards.
import { spawn } from 'node:child_process';
import path from 'node:path';
import { openBrowser } from '../../packages/terzicon/src/measure/browser.js';

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Starts the site on a free port. `published` leaves out measuring, like any static host. */
export async function serveSite({ published = false } = {}) {
  const port = 20000 + Math.floor(Math.random() * 20000);
  const server = spawn(process.execPath, [
    path.join(import.meta.dirname, '../server.js'),
    String(port),
    ...(published ? ['--published'] : []),
  ]);
  await new Promise((resolve, reject) => {
    server.stdout.once('data', resolve);
    server.once('exit', () =>
      reject(new Error('The site did not start. Run npm run build first.')),
    );
  });
  return { site: `http://127.0.0.1:${port}`, stop: () => server.kill() };
}

/**
 * @param {(site: string, browser: object) => Promise<{ checked: string, problems: string[] }>} check
 * @param {{ published?: boolean }} [options]
 */
export async function checkSite(check, options) {
  const { site, stop } = await serveSite(options);
  const browser = await openBrowser();
  try {
    const { checked, problems } = await check(site, browser);
    for (const problem of [...new Set(problems)].slice(0, 30)) console.log(problem);
    console.log(`${checked}; ${problems.length} problems`);
    process.exitCode = problems.length ? 1 : 0;
  } finally {
    await browser.close();
    stop();
  }
}

/** Runs in the page: gives form fields a new value, as a person would. */
export function changeSettings(values) {
  for (const [id, value] of Object.entries(values)) {
    const input = document.getElementById(id);
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
}
