// Whatever color a person picks, words, buttons, lines and the focus ring stay easy to see on every
// page, in the light and the dark view, and one click takes the change back.
import { changeSettings, checkSite, wait } from './with-site.js';
import { findLowContrast } from './contrast.js';

const COLORS = ['#ffe600', '#cccccc', '#ffffff', '#222222', '#00e5ff', '#ff00aa'];
const PAGES = ['/', '/tr/', '/icons/', '/icons/cart/', '/docs/usage/', '/nope/'];
const DARK_BRAND = 'volta';

/** The variables that dress the page. The map behind the title moves on its own, so it is left out. */
const dressOf = () => {
  const { style } = document.documentElement;
  return [...style]
    .filter((name) => name.startsWith('--'))
    .map((name) => `${name}:${style.getPropertyValue(name)}`)
    .join(';');
};

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;

  const visit = async (theme, brand) => {
    const page = await browser.newPage({ theme });
    await page.setViewport({ width: 1280, height: 900 });
    const open = async (address) => {
      await page.goto(site + address);
      await wait(350);
    };
    for (const color of COLORS) {
      await open('/');
      if (brand)
        await page.evaluate((key) => document.getElementById(`brand-${key}`).click(), brand);
      const before = await page.evaluate(dressOf);
      await page.evaluate(changeSettings, { ink: color, accent: color });
      await wait(150);
      for (const address of PAGES) {
        await open(address);
        const found = await page.evaluate(findLowContrast);
        const where = `${address} ${theme}${brand ? ` ${brand}` : ''} ${color}`;
        problems.push(...found.map((text) => `${where}: ${text}`));
        count++;
      }
      await open('/');
      await page.evaluate(() => document.querySelector('#reset').click());
      await wait(150);
      const after = await page.evaluate(dressOf);
      if (after !== before) problems.push(`${theme} ${color}: reset leaves something behind`);
      await page.evaluate(() => document.querySelector('[name=brand]').click());
    }
    if (!brand) {
      await open('/');
      const before = await page.evaluate(dressOf);
      await page.evaluate(changeSettings, { 'map-x': 3.4, 'map-y': 2.6 });
      await wait(150);
      if ((await page.evaluate(dressOf)) === before) {
        problems.push(`${theme}: the map changes nothing`);
      }
      const chosen = await page.evaluate(dressOf);
      await page.evaluate(changeSettings, { corner: 1 });
      await wait(150);
      await page.evaluate(() => document.querySelector('#reset').click());
      await wait(150);
      if ((await page.evaluate(dressOf)) !== chosen) {
        problems.push(`${theme}: reset does not lead back to the place on the map`);
      }
      await page.evaluate(() => document.querySelector('[name=brand]').click());
      await wait(150);
      const after = await page.evaluate(dressOf);
      if (after !== before) problems.push(`${theme}: the first brand leaves something of the map`);
    }
    await page.close();
  };

  // One after the other: the pages of one browser share what they save.
  for (const theme of ['light', 'dark']) {
    await visit(theme);
    await visit(theme, DARK_BRAND);
  }
  return { checked: `${count} views`, problems };
});
