// On a phone every page leads everywhere: the menu, the other language and the dark view are there.
// The dark view follows the system, can be chosen and stays. A missing page speaks the language of
// its address.
import { checkSite, wait } from './with-site.js';

const PAGES = ['/', '/icons/', '/icons/cart/', '/docs/install/', '/nope/'];

function findProblems(home) {
  const problems = [];
  const isShown = (element) => element?.checkVisibility();
  document.querySelector('button[popovertarget]')?.click();
  const links = [...document.querySelectorAll('a')].filter(isShown);
  const leadsTo = (end) => links.some((link) => link.pathname === home + end);
  if (!leadsTo('')) problems.push('no way home');
  if (!leadsTo('icons/')) problems.push('no way to the icons');
  if (!leadsTo('docs/install/')) problems.push('no way to the docs');
  const isMissing = !!document.querySelector('.missing');
  const language = document.documentElement.lang;
  const other = links.some((link) => link.hreflang && link.hreflang !== language);
  if (!isMissing && !other) problems.push('no way to the other language');
  if (![...document.querySelectorAll('.theme-button')].some(isShown)) problems.push('no dark view');
  return problems;
}

const themeOf = () => {
  const { backgroundColor } = getComputedStyle(document.body);
  const isClear = backgroundColor === 'rgba(0, 0, 0, 0)';
  const paper = isClear
    ? getComputedStyle(document.documentElement).backgroundColor
    : backgroundColor;
  const [r, g, b] = paper.match(/[\d.]+/g);
  return +r + +g + +b < 200 ? 'dark' : 'light';
};

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;
  for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ theme });
    await page.setViewport({ width: 390, height: 844 });
    const open = async (address) => {
      await page.goto(site + address);
      await wait(300);
    };
    for (const language of ['en', 'tr']) {
      const home = language === 'tr' ? '/tr/' : '/';
      for (const address of PAGES) {
        const path = home + address.slice(1);
        await open(path);
        const report = (text) => problems.push(`${path} ${theme}: ${text}`);
        if ((await page.evaluate(themeOf)) !== theme) report('does not follow the system');
        if ((await page.evaluate(() => document.documentElement.lang)) !== language) {
          report('wrong language');
        }
        if (address === '/nope/') {
          const text = await page.evaluate(() => document.querySelector('main').innerText);
          if (/[\u011e\u011f\u0131\u015e\u015f]/.test(text) !== (language === 'tr')) {
            report('text in the wrong language');
          }
        }
        (await page.evaluate(findProblems, home)).forEach(report);
        count++;
      }
    }
    // A choice wins over the system and stays on the next page.
    await open('/');
    await page.evaluate(() => document.querySelector('.theme-button')?.click());
    await open('/icons/cart/');
    if ((await page.evaluate(themeOf)) === theme)
      problems.push(`${theme}: the choice is forgotten`);
    await page.evaluate(() => localStorage.clear());
    await page.close();
  }
  return { checked: `${count} phone views`, problems };
});
