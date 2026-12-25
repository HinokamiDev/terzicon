// Measures an address that a visitor typed. Refuses private networks and works on one at a time.
import dns from 'node:dns/promises';
import net from 'node:net';
import { completeBrand } from '../packages/draw/brand.js';
import { MeasureError, openBrowser } from '../packages/terzicon/src/measure/browser.js';
import { measure } from '../packages/terzicon/src/measure/measure.js';
import { chooseSettings } from '../packages/terzicon/src/measure/settings.js';

const PRIVATE_V4 =
  /^(0|10|127|169\.254|192\.168|172\.(1[6-9]|2\d|3[01])|100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7]))\./;
const PRIVATE_V6 = /^(::1?$|f[cd]|fe80|::ffff:)/i;
const isPrivate = (ip) => (net.isIPv6(ip) ? PRIVATE_V6 : PRIVATE_V4).test(ip);

async function checkAddress(text) {
  let url;
  try {
    url = new URL(/^https?:/.test(text.trim()) ? text.trim() : `https://${text.trim()}`);
  } catch {
    throw new MeasureError('address');
  }
  if (!url.hostname.includes('.') || url.port || url.username) throw new MeasureError('address');
  const found = await dns.lookup(url.hostname, { all: true }).catch(() => []);
  if (!found.length || found.some(({ address }) => isPrivate(address))) {
    throw new MeasureError('address');
  }
  return url;
}

async function measureNow(url) {
  const browser = await openBrowser();
  try {
    let headerShot = null;
    const measured = await measure(browser, `${url.origin}/`, {
      onHeader: (png) => (headerShot = `data:image/png;base64,${png}`),
    });
    const { brand, reasons } = chooseSettings(measured);
    return {
      site: url.hostname.replace(/^www\./, ''),
      brand: completeBrand(brand),
      reasons,
      headerShot,
    };
  } finally {
    await browser.close();
  }
}

const known = new Map();
let queue = Promise.resolve();

export async function measureForSite(text) {
  const url = await checkAddress(text);
  if (known.has(url.hostname)) return known.get(url.hostname);
  const task = queue.then(() => measureNow(url));
  queue = task.catch(() => {});
  const result = await task;
  known.set(url.hostname, result);
  return result;
}
