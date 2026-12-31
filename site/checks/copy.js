// Everything a copy button gives must be what the screen shows: the SVG pixel by pixel, the command
// and the prompt with every setting that was changed by hand.
import { execFileSync } from 'node:child_process';
import { changeSettings, checkSite, wait } from './with-site.js';

const ICONS = [
  'return',
  'delivery',
  'cart',
  'store',
  'mascara',
  'search',
  'bed',
  'stroller',
  'logo-react',
];
const BRANDS = [
  null,
  { corner: 0, weight: 1.2, ink: '#112233', accent: '#cc3300' },
  { corner: 3.6, weight: 2.9, ink: '#0a5c36', accent: '#7a1fa2' },
];
const MOST_DIFFERENCE = 0.004;

/** The real clipboard belongs to the person at this computer, so the page gets one of its own. */
function catchCopies() {
  window.copied = null;
  const clipboard = {
    writeText: async (text) => (window.copied = text),
    write: async ([item]) => (window.copied = await (await item.getType('text/plain')).text()),
  };
  Object.defineProperty(navigator, 'clipboard', { configurable: true, value: clipboard });
}

/** Share of the pixels that differ between the icon on the page and the copied one. */
async function compare(copied) {
  const SIZE = 480;
  const paint = async (svg) => {
    const image = new Image();
    image.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
    await image.decode();
    const context = new OffscreenCanvas(SIZE, SIZE).getContext('2d');
    context.drawImage(image, 0, 0, SIZE, SIZE);
    return context.getImageData(0, 0, SIZE, SIZE).data;
  };
  const shown = document.querySelector('#large svg').cloneNode(true);
  shown.setAttribute('width', SIZE);
  shown.setAttribute('height', SIZE);
  const source = new XMLSerializer().serializeToString(shown);
  const a = await paint(source);
  const b = await paint(
    copied
      .replace(/ style="[^"]*"/, '')
      .replace(/width="[^"]+" height="[^"]+"/, `width="${SIZE}" height="${SIZE}"`),
  );
  let inked = 0;
  let different = 0;
  for (let i = 0; i < a.length; i += 4) {
    if (a[i + 3] > 8) inked++;
    const alpha = Math.abs(a[i + 3] - b[i + 3]) > 90;
    const color =
      a[i + 3] > 200 &&
      b[i + 3] > 200 &&
      Math.hypot(a[i] - b[i], a[i + 1] - b[i + 1], a[i + 2] - b[i + 2]) > 12;
    if (alpha || color) different++;
  }
  return different / inked;
}

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;
  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });
  const open = async (address) => {
    await page.goto(site + address);
    await wait(500);
  };
  const copy = async (selector) => {
    await page.evaluate(catchCopies);
    await page.evaluate((s) => document.querySelector(s).click(), selector);
    for (let i = 0; i < 40; i++) {
      const text = await page.evaluate(() => window.copied);
      if (text) return text;
      await wait(100);
    }
    return '';
  };

  for (const brand of BRANDS) {
    await open('/');
    await page.evaluate(() => localStorage.clear());
    await open('/');
    if (brand) await page.evaluate(changeSettings, brand);
    await wait(400);

    const command = await page.evaluate(() => document.querySelector('#command').textContent);
    const prompt = await copy('#copy-prompt');
    if (!prompt.includes(command)) problems.push(`the prompt has another command than ${command}`);
    // A shell must read the colors as they are: without quotes # starts a comment.
    const script = command.replace(
      'npx terzicon',
      `"$NODE" -e 'console.log(JSON.stringify(process.argv.slice(1)))' --`,
    );
    const env = { ...process.env, NODE: process.execPath };
    const read = JSON.parse(execFileSync('/bin/sh', ['-c', script], { env, encoding: 'utf8' }));
    for (const [key, value] of Object.entries(brand || {})) {
      const expected = String(value).toUpperCase();
      if (read[read.indexOf(`--${key}`) + 1] !== expected) problems.push(`command lost --${key}`);
    }

    // The home page saves a brand at once. A visitor who comes straight to an icon page has none.
    if (!brand) await page.evaluate(() => localStorage.clear());
    for (const name of ICONS) {
      const label = `${name}${brand ? `, corner ${brand.corner}` : ''}`;
      await open(`/icons/${name}/`);
      const kinds = await page.evaluate(() =>
        [...document.querySelectorAll('[name=kind]')].map(({ value }) => value),
      );
      for (const kind of kinds) {
        for (const size of kind === 'default' ? [16, 20, 24, 48] : [24]) {
          const what = `${label}, ${kind} ${size}`;
          await page.evaluate(
            (k, n) => {
              document.querySelector(`[name=size][value="${n}"]`).click();
              document.querySelector(`[name=kind][value="${k}"]`).click();
            },
            kind,
            size,
          );
          await wait(120);
          const svg = await copy('#take-copy');
          count++;
          if (!/^<svg .*<\/svg>$/s.test(svg) || /mask|stroke|var\(/.test(svg)) {
            problems.push(`${what}: not a plain SVG`);
            continue;
          }
          const difference = await page.evaluate(compare, svg);
          if (difference > MOST_DIFFERENCE) {
            problems.push(`${what}: ${(difference * 100).toFixed(1)}% of the pixels differ`);
          }
          const shown = await page.evaluate(() => document.querySelector('#preview').textContent);
          if (shown !== svg) problems.push(`${what}: the code on the page differs from the copy`);
        }
      }
      const iconPrompt = await copy('[data-copy]');
      if (brand && !iconPrompt.includes(`--corner ${brand.corner}`)) {
        problems.push(`${label}: the prompt lost the settings`);
      }
    }
  }
  // The samples under the icon follow the sign, on the page and in what their button copies.
  for (const [address, sign, wanted] of [
    ['/icons/umbrella/', 'lock', ['UmbrellaLock', 'umbrella+lock', 'umbrella-lock']],
    ['/tr/icons/umbrella/', 'lock', ['UmbrellaLock', 'umbrella+lock', 'umbrella-lock']],
    ['/tr/icons/umbrella/', '', ['Umbrella', 'umbrella']],
    ['/icons/logo-react/', '', ['LogoReact', 'logo-react']],
  ]) {
    await open(address);
    if (sign) {
      await page.evaluate((s) => document.querySelector(`[name=sign][value=${s}]`).click(), sign);
      await wait(300);
    }
    const samples = await page.evaluate(() =>
      [...document.querySelectorAll('#samples .expressive-code')].map((block) => ({
        shown: [...block.querySelectorAll('.ec-line')].map((line) =>
          line.textContent.replaceAll('\n', ''),
        ),
        copied: block.querySelector('[data-code]').dataset.code.split('\u007f'),
      })),
    );
    const all = samples.map(({ copied }) => copied.join('\n')).join('\n');
    count += samples.length;
    if (!samples.length || samples.some((it) => it.shown.join('\n') !== it.copied.join('\n')))
      problems.push(`${address} ${sign}: a sample copies something else than it shows`);
    for (const word of wanted)
      if (!all.includes(word)) problems.push(`${address} ${sign}: no ${word} in the samples`);
    if (sign && /<Umbrella |name="umbrella"|(get|al) umbrella( |$)/m.test(all))
      problems.push(`${address} ${sign}: a sample still gives the plain icon`);
  }
  const isShown = (selector) => document.querySelector(selector).checkVisibility();
  // A brand with one color: nothing offers a second one until the visitor adds it.
  await open('/?brand=example.com&sector=travel&ink=5D172E&accent=5D172E&corner=1&weight=1.96');
  const offers = (selector) => page.evaluate(isShown, selector);
  if (!(await page.evaluate(() => !!document.querySelector('#color-accent.is-empty')))) {
    problems.push('home: one color, but the second one is not empty');
  }
  await open('/icons/ticket/');
  if (await offers('.kinds [data-kind=two-tone]')) problems.push('two colors offered with one');
  await page.evaluate(changeSettings, { 'set-ink': '#0a5c36' });
  await wait(200);
  if (await offers('.kinds [data-kind=two-tone]'))
    problems.push('a new ink left the old one behind');
  await page.evaluate(changeSettings, { 'set-accent': '#1a8fd0' });
  await wait(300);
  if (!(await page.evaluate(() => document.querySelector('[name=kind][value=two-tone]').checked))) {
    problems.push('a second color does not show');
  }
  await page.evaluate(() => document.querySelector('#suggested').click());
  await wait(200);
  if (await offers('.kinds [data-kind=two-tone]'))
    problems.push('the second color did not go away');
  // The longest names must fit beside their icon.
  await page.setViewport({ width: 390, height: 844 });
  for (const name of ['ticket', 'leave-with-neighbor', 'logo-buy-me-a-coffee']) {
    await open(`/tr/icons/${name}/`);
    await page.evaluate(() => document.querySelector('[name=kind][value=text]').click());
    await wait(300);
    const fits = await page.evaluate(() => {
      const word = document.querySelector('#large b').getBoundingClientRect();
      return word.left >= 0 && word.right <= innerWidth && word.width > 60;
    });
    if (!fits) problems.push(`${name}: the word beside the icon does not fit`);
  }
  await page.setViewport({ width: 1280, height: 900 });

  // What the visitor changes for one icon can be taken back, also after it went to the whole set.
  await open('/');
  await page.evaluate(() => localStorage.clear());
  await open('/');
  await page.evaluate(changeSettings, { 'map-x': 2, 'map-y': 2.4 });
  await wait(300);
  await open('/icons/cart/');
  const savedCorner = () => JSON.parse(localStorage.getItem('terzicon')).brand.radius;
  const canGoBack = () => !document.querySelector('#suggested').disabled;
  const cornerNow = () => document.querySelector('#set-corner').value;
  if (await page.evaluate(canGoBack)) problems.push('nothing changed, but it can go back');
  await page.evaluate(changeSettings, { 'set-corner': 1 });
  await wait(400);
  await open('/icons/store/');
  if ((await page.evaluate(cornerNow)) !== '2') problems.push('a change went to another icon');
  await open('/icons/cart/');
  if ((await page.evaluate(cornerNow)) !== '1') problems.push('a change was lost on the way back');
  await page.evaluate(() => document.querySelector('#whole-set').click());
  await wait(300);
  await open('/icons/store/');
  if ((await page.evaluate(cornerNow)) !== '1') problems.push('the whole set did not change');
  await page.evaluate(() => document.querySelector('#suggested').click());
  await wait(400);
  if ((await page.evaluate(cornerNow)) !== '2') problems.push('the suggested corner is lost');
  if ((await page.evaluate(savedCorner)) !== 1) problems.push('one icon took the whole set back');
  await page.evaluate(() => document.querySelector('#whole-set').click());
  await wait(300);
  if ((await page.evaluate(savedCorner)) !== 2) problems.push('the set does not go back');
  // A brand with two kinds of corners gets both of them back.
  await open('/?brand=volta');
  await open('/icons/camera/');
  const picture = () => document.querySelector('#large').innerHTML.replace(/c\d+_/g, '');
  const before = await page.evaluate(picture);
  await page.evaluate(changeSettings, { 'set-corner': 3 });
  await wait(300);
  await page.evaluate(() => document.querySelector('#suggested').click());
  await wait(400);
  if ((await page.evaluate(picture)) !== before) problems.push('volta: the first shape is lost');

  // The list: what it counts is what it shows, whatever came first, the filter or the search.
  await open('/tr/icons/');
  const press = (selector) => page.evaluate((s) => document.querySelector(s).click(), selector);
  const type = (words) => page.evaluate(changeSettings, { q: words });
  await press('[data-sector=health]');
  await wait(400);
  await type('fatura');
  await wait(300);
  await press('[data-sector=""]');
  await wait(300);
  const list = await page.evaluate(() => ({
    said: parseInt(document.querySelector('#result').textContent, 10),
    seen:
      [...document.querySelectorAll('#found li')].filter((li) => li.checkVisibility()).length +
      (document.querySelector('#answer').checkVisibility() ? 1 : 0),
  }));
  if (!list.seen || list.said !== list.seen) problems.push(`list: ${JSON.stringify(list)}`);
  await press('#select');
  await press('#select-shown');
  await press('#select');
  await open('/tr/icons/');
  const kept = await page.evaluate(() => document.querySelector('#select').textContent.trim());
  if (!kept.includes(`(${list.seen})`)) problems.push(`the choice is lost: ${kept}`);
  return { checked: `${count} drawings`, problems };
});
