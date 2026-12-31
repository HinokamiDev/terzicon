// Drives the Chrome, Edge or Chromium that is already on the computer, without a library: Node's own
// WebSocket talks to the browser's DevTools protocol. Only what measuring needs is here.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Something the person can fix. `code` picks the message in cli/messages.js. */
export class MeasureError extends Error {
  constructor(code, detail = '') {
    super(`${code} ${detail}`.trim());
    this.code = code;
    this.detail = detail;
  }
}

function candidates() {
  const { env, platform } = process;
  if (platform === 'darwin') {
    const names = [
      'Google Chrome',
      'Google Chrome Beta',
      'Chromium',
      'Microsoft Edge',
      'Brave Browser',
    ];
    const folders = ['/Applications', path.join(os.homedir(), 'Applications')];
    return names.flatMap((name) =>
      folders.map((folder) => `${folder}/${name}.app/Contents/MacOS/${name}`),
    );
  }
  if (platform === 'win32') {
    const files = [
      'Google\\Chrome\\Application\\chrome.exe',
      'Microsoft\\Edge\\Application\\msedge.exe',
      'Chromium\\Application\\chrome.exe',
    ];
    return [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA]
      .filter(Boolean)
      .flatMap((folder) => files.map((file) => path.join(folder, file)));
  }
  const names = [
    'google-chrome',
    'google-chrome-stable',
    'chromium',
    'chromium-browser',
    'microsoft-edge',
  ];
  return (env.PATH || '')
    .split(':')
    .flatMap((folder) => names.map((name) => path.join(folder, name)));
}

export const findBrowser = () =>
  [process.env.CHROME_PATH, ...candidates()].find((file) => file && fs.existsSync(file));

const FLAGS = [
  '--headless=new',
  '--remote-debugging-port=0',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-extensions',
  '--disable-background-networking',
  '--disable-sync',
  '--mute-audio',
  '--hide-scrollbars',
  '--password-store=basic',
  '--use-mock-keychain',
];

const START_TIME = Number(process.env.TERZICON_START) || 20000;
const SIGNALS = ['SIGINT', 'SIGTERM', 'SIGHUP'];

/** Address of the DevTools socket, which the browser prints when it is ready. */
function readAddress(child) {
  return new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new MeasureError('browser-start')), START_TIME);
    child.stderr.on('data', (data) => {
      output += data;
      const match = output.match(/DevTools listening on (ws:\S+)/);
      if (!match) return;
      clearTimeout(timer);
      resolve(match[1]);
    });
    child.on('error', ({ code }) => {
      clearTimeout(timer);
      reject(new MeasureError('browser-start', `(${code})`)); // no permission, or a folder
    });
    child.on('exit', (code) => {
      clearTimeout(timer);
      reject(new MeasureError('browser-start', `(exit ${code})`));
    });
  });
}

async function connect(address) {
  const socket = new WebSocket(address);
  const pending = new Map();
  const listeners = new Set();
  let lastId = 0;
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new MeasureError('browser-start'));
  });
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (!message.id) {
      for (const listener of listeners) listener(message);
      return;
    }
    const { resolve, reject } = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) reject(new Error(message.error.message));
    else resolve(message.result);
  };
  socket.onclose = () => {
    for (const { reject } of pending.values()) reject(new MeasureError('browser-closed'));
    pending.clear();
  };
  const send = (method, params = {}, sessionId) =>
    new Promise((resolve, reject) => {
      const id = ++lastId;
      pending.set(id, { resolve, reject });
      socket.send(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }));
    });
  return { send, listeners, close: () => socket.close() };
}

function createPage({ send, listeners }, sessionId, targetId, mainFrame) {
  const call = (method, params) => send(method, params, sessionId);
  let currentUrl = 'about:blank';
  return {
    url: () => currentUrl,
    close: () => send('Target.closeTarget', { targetId }).catch(() => {}),

    setViewport: ({ width, height, scale = 1 }) =>
      call('Emulation.setDeviceMetricsOverride', {
        width,
        height,
        deviceScaleFactor: scale,
        mobile: false,
      }),

    /** Opens an address and waits for its document. Returns the HTTP status. */
    async goto(url, { timeout = 35000 } = {}) {
      let status = 0;
      let finish;
      let fail;
      const loaded = new Promise((resolve, reject) => {
        finish = resolve;
        fail = reject;
      });
      const listen = ({ sessionId: session, method, params }) => {
        if (session !== sessionId) return;
        if (method === 'Network.responseReceived') {
          const isPage = params.type === 'Document' && params.frameId === mainFrame;
          if (isPage) status = params.response.status;
        }
        if (method === 'Page.frameNavigated' && params.frame.id === mainFrame) {
          currentUrl = params.frame.url;
        }
        if (method === 'Page.domContentEventFired') finish();
      };
      listeners.add(listen);
      const timer = setTimeout(() => fail(new MeasureError('timeout')), timeout);
      try {
        const { errorText } = await call('Page.navigate', { url });
        // An error page without any text still has its HTTP status.
        if (errorText && status) return status;
        if (errorText) {
          const unreachable = /ERR_(NAME|ADDRESS|CONNECTION|INTERNET|SSL|CERT)/.test(errorText);
          throw new MeasureError(
            unreachable ? 'not-found' : /TIMED_OUT/.test(errorText) ? 'timeout' : 'failed',
            errorText,
          );
        }
        await loaded;
        return status;
      } finally {
        clearTimeout(timer);
        listeners.delete(listen);
        loaded.catch(() => {});
      }
    },

    /** Runs a function inside the page. It cannot see anything outside itself. */
    async evaluate(fn, ...values) {
      const list = values.map((value) => JSON.stringify(value) ?? 'undefined').join(',');
      const { result, exceptionDetails } = await call('Runtime.evaluate', {
        expression: `(${fn})(${list})`,
        awaitPromise: true,
        returnByValue: true,
      });
      if (exceptionDetails) {
        const text = exceptionDetails.exception?.description || exceptionDetails.text;
        throw new Error(text.split('\n')[0]);
      }
      return result.value;
    },

    /** PNG as base64. */
    async screenshot(clip) {
      const { data } = await call('Page.captureScreenshot', {
        format: 'png',
        ...(clip ? { clip: { scale: 1, ...clip }, captureBeyondViewport: false } : {}),
      });
      return data;
    },
  };
}

/** On a slow computer the first start can take longer than anybody waits. The second one is quick. */
export async function openBrowser() {
  try {
    return await startBrowser();
  } catch (error) {
    if (error.code !== 'browser-start' || error.detail) throw error;
    return startBrowser();
  }
}

async function startBrowser() {
  if (typeof WebSocket === 'undefined') throw new MeasureError('old-node');
  const file = findBrowser();
  if (!file) throw new MeasureError('no-browser');
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'terzicon-'));
  const child = spawn(file, [...FLAGS, `--user-data-dir=${profile}`, 'about:blank'], {
    stdio: ['ignore', 'ignore', 'pipe'],
  });
  const removeProfile = () => {
    try {
      fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 });
    } catch {
      // Windows can hold a file for a while longer. An empty profile left among the temporary files is
      // no reason to lose the measurement.
    }
  };
  const kill = () => child.kill();
  // A stopped process does not get an exit event, and the browser would stay open behind it.
  const stop = (signal) => {
    child.once('exit', () => {
      removeProfile();
      process.exit(128 + os.constants.signals[signal]);
    });
    kill();
  };
  const releaseProcess = () => {
    process.off('exit', kill);
    for (const signal of SIGNALS) process.off(signal, stop);
  };
  process.once('exit', kill);
  for (const signal of SIGNALS) process.once(signal, stop);
  let connection;
  try {
    connection = await connect(await readAddress(child));
  } catch (error) {
    // A browser that hangs does not listen to a polite request, and it would keep this command open.
    releaseProcess();
    child.kill('SIGKILL');
    child.stderr.destroy();
    child.unref();
    removeProfile();
    throw error;
  }
  const { send } = connection;

  return {
    pid: child.pid,

    /** The measurement must not depend on the dark mode of this computer, so the theme is fixed. */
    async newPage({ theme = 'light' } = {}) {
      const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      await Promise.all(
        ['Page.enable', 'Network.enable', 'Runtime.enable'].map((m) => send(m, {}, sessionId)),
      );
      const features = [
        { name: 'prefers-color-scheme', value: theme },
        { name: 'prefers-reduced-motion', value: 'reduce' },
      ];
      await send('Emulation.setEmulatedMedia', { features }, sessionId);
      const { frameTree } = await send('Page.getFrameTree', {}, sessionId);
      return createPage(connection, sessionId, targetId, frameTree.frame.id);
    },

    async close() {
      const closed = new Promise((resolve) => child.once('exit', resolve));
      await Promise.race([send('Browser.close').catch(() => {}), wait(3000)]);
      connection.close();
      if (child.exitCode === null) await Promise.race([closed, wait(3000)]);
      kill();
      releaseProcess();
      // Helper processes of Chrome can keep the pipe open, which would keep Node running.
      child.stderr.destroy();
      child.unref();
      removeProfile();
    },
  };
}
