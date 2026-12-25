// Contrast, text size, names, size of touch targets and order of headings, in light and dark brands.
import { findLowContrast } from './contrast.js';
import { checkSite, wait } from './with-site.js';

const PAGES = [
  '/',
  '/icons/',
  '/icons/return/',
  '/icons/cart/',
  '/docs/install/',
  '/docs/brand/',
  '/docs/principles/',
  '/nope/',
  '/tr/',
  '/tr/icons/',
  '/tr/icons/cart/',
  '/tr/docs/brand/',
];

function findProblems() {
  const problems = [];
  for (const element of document.querySelectorAll('button,a,input,select')) {
    if (!element.checkVisibility({ visibilityProperty: true })) continue;
    const named =
      element.innerText?.trim() || // what is hidden with visibility is no name
      element.getAttribute('aria-label') ||
      element.title ||
      element.labels?.length;
    if (!named) problems.push(`no name: ${element.outerHTML.slice(0, 80)}`);
    const { width, height } = element.getBoundingClientRect();
    const isHiddenInput = width <= 1 && height <= 1;
    const inText = element.closest('p,li:not(.tiles li)');
    if (!isHiddenInput && !inText && (width < 24 || height < 24)) {
      problems.push(`small target ${Math.round(width)}x${Math.round(height)}: ${element.id}`);
    }
  }
  let level = 0;
  for (const heading of document.querySelectorAll('main :is(h1,h2,h3)')) {
    const next = +heading.tagName[1];
    if (level && next > level + 1) problems.push(`heading level skipped: ${heading.textContent}`);
    level = next;
  }
  return problems;
}

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;
  for (const sector of ['baby', 'automotive']) {
    const visitWidth = async (width) => {
      const page = await browser.newPage();
      await page.setViewport({ width, height: 844 });
      await page.goto(`${site}/`);
      await wait(600);
      // Choosing a sector dresses every page in its colors; automotive has a dark background.
      await page.evaluate((key) => document.getElementById(`sector-${key}`).click(), sector);
      await wait(900);
      for (const address of PAGES) {
        await page.goto(site + address);
        await wait(700);
        const found = [
          ...(await page.evaluate(findLowContrast)),
          ...(await page.evaluate(findProblems)),
        ];
        problems.push(...found.map((text) => `${address} ${width} ${sector}: ${text}`));
        count++;
      }
      await page.evaluate(() => localStorage.clear());
      await page.close();
    };
    for (const width of [390, 1440]) await visitWidth(width);
  }
  return { checked: `${count} views`, problems };
});
