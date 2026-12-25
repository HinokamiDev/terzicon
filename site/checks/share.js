// Choosing several icons, the zip file, and links that carry a brand or a choice. A link comes from
// strangers and ends up in a command, so nothing but a brand may get through.
import zlib from 'node:zlib';
import { changeSettings, checkSite, wait } from './with-site.js';

const CHOICE = ['cart', 'return', 'store'];
const LOOK = { corner: 1, weight: 1.6, ink: '#0a5c36', accent: '#7a1fa2' };
const BAD_LINKS = [
  'brand=x.com;rm&ink=112233',
  'brand=$(whoami).com&ink=112233',
  'brand=a.com%20--ink&ink=112233',
  'brand=<img src=x onerror=alert(1)>.com&ink=112233',
  'brand=__proto__&ink=112233',
  'brand=constructor',
];
const HALF_BAD = 'brand=harbor&ink=red&corner=99&weight=-1&sector=constructor';

/** Keeps copies and downloads inside the page. */
function catchOutput() {
  window.copied = null;
  window.saved = null;
  const clipboard = { writeText: async (text) => (window.copied = text) };
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: clipboard });
  URL.createObjectURL = (blob) => {
    window.blob = blob;
    return '#';
  };
  HTMLAnchorElement.prototype.click = function () {
    if (this.download) window.saved = this.download;
    else HTMLElement.prototype.click.call(this);
  };
}

const readBlob = async () => {
  const bytes = new Uint8Array(await window.blob.arrayBuffer());
  let text = '';
  for (let i = 0; i < bytes.length; i += 4096)
    text += String.fromCharCode(...bytes.subarray(i, i + 4096));
  return btoa(text);
};

/** Reads a zip from its directory at the end, as every unzip program does. */
function unzip(file) {
  const end = file.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
  const count = file.readUInt16LE(end + 10);
  let at = file.readUInt32LE(end + 16);
  return Array.from({ length: count }, () => {
    const [crc, size] = [file.readUInt32LE(at + 16), file.readUInt32LE(at + 24)];
    const [nameLength, start] = [file.readUInt16LE(at + 28), file.readUInt32LE(at + 42)];
    const name = file.toString('utf8', at + 46, at + 46 + nameLength);
    const from = start + 30 + file.readUInt16LE(start + 26) + file.readUInt16LE(start + 28);
    const bytes = file.subarray(from, from + size);
    at += 46 + nameLength;
    return { name, text: bytes.toString(), isWhole: zlib.crc32(bytes) === crc };
  });
}

const readState = () => {
  const { brand, example, site, sector } = JSON.parse(localStorage.getItem('terzicon')) || {};
  const { ink, accent, radius, weight } = brand || {};
  return { ink, accent, radius, weight, example, site, sector };
};

await checkSite(async (site, browser) => {
  const problems = [];
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const open = async (address) => {
    await page.goto(address.startsWith('http') ? address : site + address);
    await wait(600);
    await page.evaluate(catchOutput);
  };
  const click = async (selector) => {
    await page.evaluate((s) => document.querySelector(s).click(), selector);
    await wait(150);
  };
  const waitFor = async (read) => {
    for (let i = 0; i < 80; i++) {
      const value = await page.evaluate(read);
      if (value) return value;
      await wait(100);
    }
    return null;
  };
  const state = () => page.evaluate(readState);
  const forget = () => page.evaluate(() => localStorage.clear());

  // A look made by hand travels in a link.
  await open('/');
  await click('#brand-harbor');
  await page.evaluate(changeSettings, LOOK);
  await waitFor(() => JSON.parse(localStorage.getItem('terzicon'))?.brand?.ink === '#0A5C36');
  const before = await state();
  await click('#copy-link');
  const lookLink = await waitFor(() => window.copied);
  await forget();
  await open(lookLink);
  const after = await state();
  if (JSON.stringify(before) !== JSON.stringify(after)) {
    problems.push(`the link changes the look: ${JSON.stringify(before)} ${JSON.stringify(after)}`);
  }

  // Choosing icons
  await open('/icons/');
  await click('#select');
  for (const name of CHOICE) await click(`#all li[data-name=${name}] a`);
  const address = await page.evaluate(() => location.pathname);
  if (address !== '/icons/') problems.push('choosing an icon leaves the page');
  await click('#download-selection');
  const fileName = await waitFor(() => window.saved);
  if (fileName !== 'terzicon-harbor.zip') problems.push(`the file is called ${fileName}`);
  const files = unzip(Buffer.from(await page.evaluate(readBlob), 'base64'));
  const doubles = files.length - new Set(files.map(({ name }) => name)).size;
  if (doubles) problems.push(`${doubles} files are in the zip twice`);
  if (!files.some(({ name }) => name === 'LICENSE.txt')) problems.push('the license is missing');
  for (const name of CHOICE) {
    for (const wanted of [`${name}.svg`, `${name}-selected.svg`]) {
      const file = files.find((entry) => entry.name === wanted);
      if (!file) problems.push(`${wanted} is missing`);
      else if (!file.isWhole || !/^<svg .*<\/svg>$/s.test(file.text)) {
        problems.push(`${wanted} is broken`);
      } else if (!/#0A5C36|#7A1FA2/.test(file.text)) problems.push(`${wanted} has other colors`);
    }
  }
  await click('#copy-selection');
  const choiceLink = await waitFor(() => window.copied);
  await forget();
  await open(choiceLink);
  const chosen = await page.evaluate(() =>
    [...document.querySelectorAll('#found li:has(:checked)')].map((item) => item.dataset.name),
  );
  if (chosen.sort().join() !== CHOICE.join()) problems.push(`the link chooses ${chosen}`);
  if ((await state()).ink !== '#0A5C36') problems.push('the link to a choice loses the brand');
  await click('#select');
  const boxes = await page.evaluate(() => document.querySelectorAll('.tiles input').length);
  if (boxes) problems.push(`${boxes} check boxes stay behind`);

  // A list of names
  await page.evaluate(() => {
    const input = document.querySelector('#q');
    input.value = 'cart, return, size guide, xqzw';
    input.dispatchEvent(new Event('input'));
  });
  const found = await waitFor(() =>
    [...document.querySelectorAll('#found li')].map((item) => item.dataset.name).join(),
  );
  if (found !== 'cart,return,size-guide') problems.push(`a list of names finds ${found}`);

  // Links that are not a brand
  for (const bad of BAD_LINKS) {
    await forget();
    await open(`/?${bad}`);
    const command = await page.evaluate(() => document.querySelector('#command').textContent);
    if (command !== 'npx terzicon adapt example.com --sector shopping') {
      problems.push(`${bad} got through: ${command}`);
    }
  }
  await forget();
  await open(`/?${HALF_BAD}`);
  const { ink, radius, sector } = await state();
  if (ink !== '#1D1D1B' || radius !== 0 || sector !== 'fashion') {
    problems.push(`bad settings got through: ${ink} ${radius} ${sector}`);
  }
  // A site that was measured, sent to somebody who has not measured it
  await forget();
  await open('/?brand=shop.example.com&sector=food&ink=113355&accent=CC3300&corner=2&weight=1.8');
  const command = await page.evaluate(() => document.querySelector('#command').textContent);
  const look = '--ink "#113355" --accent "#CC3300" --corner 2 --weight 1.8';
  if (command !== `npx terzicon adapt shop.example.com --sector food ${look}`) {
    problems.push(`a measured site gives: ${command}`);
  }
  return { checked: `${files.length} files, ${BAD_LINKS.length + 4} links`, problems };
});
