// Nothing on the site may be there for nothing: every setting that a visitor can see is moved, in every
// state of an icon, and the picture has to change. No two choices may look the same either.
import { openBrowser } from '../../packages/terzicon/src/measure/browser.js';
import { checkSite, wait } from './with-site.js';

const ICONS = [
  ...['ticket', 'cart', 'search', 'moon', 'account', 'star', 'store', 'notification', 'grid'],
  ...['rocket', 'dot', 'barcode', 'logo-react', 'folder', 'umbrella'],
];
const LOOKS = {
  'first visit': '',
  'one color': '?brand=example.com&sector=travel&ink=5D172E&accent=5D172E&corner=1&weight=1.96',
  heavy: '?brand=example.com&sector=travel&ink=14161A&accent=C2411F&corner=3.6&weight=2.9',
  'dark brand': '?brand=volta',
};
const LEAST = 25; // pixels that must change in a picture of 300
const PARTS = 6; // of a slider; each has to do something

/** Runs in the page. The pictures are painted, because markup can differ where nobody sees it. */
function prepare() {
  const SIZE = 300;
  const paint = async (selector) => {
    const context = new OffscreenCanvas(SIZE, SIZE).getContext('2d', { willReadFrequently: true });
    const svgs = [...document.querySelectorAll(`${selector} svg`)];
    const across = Math.ceil(Math.sqrt(svgs.length));
    const side = SIZE / across;
    await Promise.all(
      svgs.map(async (svg, i) => {
        const copy = svg.cloneNode(true);
        copy.setAttribute('width', SIZE);
        copy.setAttribute('height', SIZE);
        const style = getComputedStyle(svg);
        const text = new XMLSerializer()
          .serializeToString(copy)
          .replace(/var\((--[\w-]+)\)/g, (_, name) => style.getPropertyValue(name).trim());
        const image = new Image();
        image.src = `data:image/svg+xml,${encodeURIComponent(text)}`;
        await image.decode();
        context.drawImage(image, (i % across) * side, Math.floor(i / across) * side, side, side);
      }),
    );
    // The accent of the shop page is on its button.
    const button = document.querySelector(`${selector} .shop-buy`);
    if (button) {
      context.fillStyle = getComputedStyle(button).backgroundColor;
      context.fillRect(0, SIZE - 20, 20, 20);
    }
    return context.getImageData(0, 0, SIZE, SIZE).data;
  };
  const difference = (a, b) => {
    let count = 0;
    for (let i = 0; i < a.length; i += 4) {
      const gap = [0, 1, 2, 3].reduce((sum, k) => sum + Math.abs(a[i + k] - b[i + k]), 0);
      if (gap > 60) count++;
    }
    return count;
  };
  const frame = () =>
    new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const set = async (input, value) => {
    input.value = value;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await frame();
  };
  /** The page of an icon measures what its settings do each time the picture changes. */
  const settle = async () => {
    await frame();
    const isReady = () => document.querySelector('#workshop')?.dataset.measured !== undefined;
    if (!document.querySelector('#workshop')) return;
    for (let i = 0; i < 100 && !isReady(); i++) await new Promise((go) => setTimeout(go, 20));
  };
  const press = async (input) => {
    input.click();
    await settle();
  };

  /** Moves one slider through its parts, or gives a color field another color. */
  const moveOne = async (input, picture, least) => {
    const before = input.value;
    const silent = [];
    if (input.type === 'color') {
      const first = await paint(picture);
      await set(input, '#1a8fd0');
      if (difference(first, await paint(picture)) < least) silent.push('any color');
    } else {
      const [from, to] = [+input.min, +input.max];
      let last;
      for (let part = 0; part <= window.parts; part++) {
        const value = from + ((to - from) * part) / window.parts;
        await set(input, value);
        const now = await paint(picture);
        if (last && difference(last, now) < least) {
          silent.push(`up to ${value.toFixed(2)}`);
        }
        last = now;
      }
    }
    await set(input, before);
    input.dispatchEvent(new Event('change', { bubbles: true }));
    await settle();
    return silent;
  };

  window.tryAll = async (inputs, picture, least) => {
    const problems = [];
    for (const selector of inputs) {
      const input = document.querySelector(selector);
      if (!input?.checkVisibility()) continue;
      const silent = await moveOne(input, picture, least);
      // The first part of a corner is always faint, and in the middle a shape may rest before its line
      // ends turn round. A slider that rests at its end, or for most of its way, is dead.
      const isDead =
        input.type === 'color'
          ? silent.length > 0
          : silent.length > 2 || silent.includes(`up to ${(+input.max).toFixed(2)}`);
      if (isDead) problems.push(`${selector} changes nothing (${silent.join(', ')})`);
    }
    return problems;
  };

  window.tryIcon = async (least) => {
    const problems = [];
    await settle();
    // Every sign is another picture, on the icon and inside it, also when the icon is filled.
    const signs = [...document.querySelectorAll('#signs label:not([hidden]) [name=sign]')];
    const looks = [];
    const see = async (what) => {
      const picture = await paint('#large');
      const twin = looks.find((other) => difference(other.picture, picture) < least);
      if (twin) problems.push(`sign: ${what} looks like ${twin.what}`);
      looks.push({ what, picture });
    };
    for (const kind of signs.length ? ['default', 'selected'] : []) {
      const place = document.querySelector(`[name=kind][value=${kind}]`);
      if (!place) continue;
      await press(place);
      for (const sign of signs) {
        await press(sign);
        if (!place.checked) break;
        await see(`${kind} ${sign.value || 'none'}`);
        const inside = document.querySelector('#sign-place:not([hidden]) [value=inside]');
        if (!inside) continue;
        await press(inside);
        await see(`${kind} ${sign.value} inside`);
        await press(document.querySelector('#sign-place [value=corner]'));
      }
    }
    if (signs.length) {
      await press(signs[0]);
      await press(document.querySelector('[name=kind][value=default]'));
    }
    const kinds = () =>
      [...document.querySelectorAll('[name=kind]')].filter((it) =>
        it.closest('label').checkVisibility(),
      );
    const samples = await Promise.all(
      kinds().map(({ value }) => paint(`.sample[data-kind="${value}"]`)),
    );
    samples.forEach((sample, i) => {
      for (let k = i + 1; k < samples.length; k++) {
        const [a, b] = [kinds()[i].value, kinds()[k].value];
        const isText = [a, b].includes('text'); // told apart by its word
        if (!isText && difference(sample, samples[k]) < least)
          problems.push(`${a} looks like ${b}`);
      }
    });
    for (const { value } of kinds()) {
      const choose = () => press(document.querySelector(`[name=kind][value="${value}"]`));
      await choose();
      const sliders = ['#set-corner', '#set-weight', '#set-ink'];
      for (const problem of await window.tryAll(sliders, '#large', least)) {
        problems.push(`${value}: ${problem}`);
      }
      await choose();
      // A second color may lead to a picture that has one, but something has to change.
      for (const problem of await window.tryAll(['#set-accent'], '#large', least)) {
        problems.push(`${value}: ${problem}`);
      }
      await choose();
      for (const group of ['size', 'text-weight']) {
        const looks = new Set();
        const choices = [...document.querySelectorAll(`[name=${group}]`)].filter((input) =>
          input.closest('label').checkVisibility(),
        );
        for (const input of choices) {
          await press(input);
          looks.add(document.querySelector('#stage').innerHTML.replace(/c\d+_\d+/g, ''));
        }
        if (looks.size < choices.length) problems.push(`${value}: two of ${group} look the same`);
      }
      const back = document.querySelector('#suggested');
      if (!back.disabled) {
        await press(back);
        if (!back.disabled) problems.push(`${value}: "back to suggested" does not go back`);
      }
    }
    return problems;
  };
}

await checkSite(async (site) => {
  const problems = [];
  let count = 0;

  const visitIcons = async (page, look, query) => {
    await page.setViewport({ width: 1280, height: 900 });
    for (const name of ICONS) {
      await page.goto(`${site}/icons/${name}/${query}`);
      await wait(300);
      await page.evaluate(prepare);
      await page.evaluate((parts) => (window.parts = parts), PARTS);
      const found = await page.evaluate((least) => window.tryIcon(least), LEAST);
      problems.push(...found.map((text) => `${name}, ${look}: ${text}`));
      count++;
    }
  };

  const visitHome = async (page) => {
    await page.setViewport({ width: 1440, height: 1000 });
    await page.goto(site);
    await wait(500);
    await page.evaluate(prepare);
    await page.evaluate((parts) => (window.parts = parts), PARTS);
    await page.evaluate(() => document.querySelector('#shop-stage').scrollIntoView());
    await wait(2500); // the thread comes in by itself
    const sectors = await page.evaluate(() =>
      [...document.querySelectorAll('[name=sector]')].map(({ id }) => id),
    );
    for (const id of sectors) {
      await page.evaluate((sector) => document.getElementById(sector).click(), id);
      await page.evaluate(() => document.querySelector('#shop-stage').scrollIntoView());
      await wait(100);
      const found = await page.evaluate(
        (least) => window.tryAll(['#corner', '#weight', '#ink', '#accent'], '#shop', least),
        LEAST / 3,
      );
      problems.push(...found.map((text) => `home, ${id}: ${text}`));
      count++;
    }
  };

  // A page behind another one draws nothing, so each job has a browser of its own.
  const jobs = [
    ...Object.entries(LOOKS).map(
      ([look, query]) =>
        (page) =>
          visitIcons(page, look, query),
    ),
    visitHome,
  ];
  await Promise.all(
    jobs.map(async (job) => {
      const browser = await openBrowser();
      try {
        await job(await browser.newPage());
      } finally {
        await browser.close();
      }
    }),
  );
  return { checked: `${count} pages`, problems };
});
