// Larger text, wider letter spacing and 400% zoom must not hide, cover or cut anything
// (WCAG 2.2: 1.4.4, 1.4.10, 1.4.12).
import { checkSite, wait } from './with-site.js';

// Text at 200% also moves the breakpoints of a page, which a style cannot imitate. The documentation
// uses the layout of the framework, so it is checked at the width where both agree.
const FRAMEWORK_WIDTHS = [390];
const usesFramework = (address, name) => address.includes('/docs/') && name.startsWith('text');

const PAGES = ['/', '/tr/', '/icons/', '/tr/icons/', '/icons/cart/', '/tr/docs/brand/', '/nope/'];

const SPACING = `* { line-height: 1.5 !important; letter-spacing: 0.12em !important;
  word-spacing: 0.16em !important; } p { margin-bottom: 2em !important; }`;

const SITUATIONS = [
  { name: 'text at 200%', widths: [390, 768, 1280, 1920], style: 'html { font-size: 200% }' },
  { name: 'wide spacing', widths: [390, 768, 1280, 1920], style: SPACING },
  // 1280 pixels at 400% are 320 CSS pixels.
  { name: 'zoom 400%', widths: [320], height: 256, style: '' },
];

function addStyle(css) {
  const style = document.createElement('style');
  style.textContent = css;
  document.head.append(style);
}

function findProblems() {
  const problems = [];
  const isShown = (element) =>
    element.checkVisibility({ visibilityProperty: true }) &&
    // The sliders of the map lie on top of it, and only while the keyboard is in them.
    !element.closest('.map-sliders:not(:focus-within)') &&
    !element.closest('.visually-hidden,.sr-only,.skip,svg,script,.sidebar-pane,[inert]');
  const nameOf = (element) => element.textContent.trim().slice(0, 24) || element.id;
  const extra = document.documentElement.scrollWidth - innerWidth;
  if (extra > 1) problems.push(`${extra} px too wide`);

  // Words that stick out of the screen or out of a box that cuts them
  const words = [];
  for (const element of document.querySelectorAll('body *')) {
    const own = [...element.childNodes].filter(
      (node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim(),
    );
    if (!own.length || !isShown(element) || element.closest('#set')) continue;
    const range = document.createRange();
    range.setStartBefore(own[0]);
    range.setEndAfter(own.at(-1));
    const rects = [...range.getClientRects()];
    const isScrolled = element.closest('pre,.tablist-wrapper,table,.chips');
    // What is scrolled out of its box is not on the screen.
    const box = element.closest('pre')?.getBoundingClientRect();
    const isInBox = (rect) => !box || (rect.bottom > box.top + 1 && rect.top < box.bottom - 1);
    for (const rect of rects.filter(isInBox)) {
      if (!isScrolled && (rect.left < -1 || rect.right > innerWidth + 1)) {
        problems.push(`sticks out of the screen: ${nameOf(element)}`);
      }
      if (rect.width > 2) words.push({ rect, element });
    }
    for (let box = element; box && box !== document.body; box = box.parentElement) {
      const { overflowX, overflowY, textOverflow } = getComputedStyle(box);
      if (isScrolled || (overflowX === 'visible' && overflowY === 'visible')) continue;
      const area = box.getBoundingClientRect();
      const isCut = rects.some(
        (r) => r.right > area.right + 2 || r.left < area.left - 2 || r.bottom > area.bottom + 2,
      );
      const scrolls = /auto|scroll/.test(overflowX + overflowY);
      if (isCut && !scrolls && textOverflow !== 'ellipsis')
        problems.push(`cut: ${nameOf(element)}`);
    }
  }
  // Words on top of other words; the fixed header may cover what scrolls below it
  words.forEach(({ rect, element }, i) => {
    for (const { rect: next, element: other } of words.slice(i + 1, i + 60)) {
      if (element.contains(other) || other.contains(element)) continue;
      if (!!element.closest('.header') !== !!other.closest('.header')) continue;
      const x = Math.min(rect.right, next.right) - Math.max(rect.left, next.left);
      const y = Math.min(rect.bottom, next.bottom) - Math.max(rect.top, next.top);
      const least = Math.min(rect.height, next.height) * 0.45;
      if (x > 4 && y > least) problems.push(`"${nameOf(element)}" covers "${nameOf(other)}"`);
    }
  });
  return [...new Set(problems)];
}

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;
  const visit = async ({ name, widths, height = 900, style }) => {
    const page = await browser.newPage();
    for (const address of PAGES) {
      for (const width of usesFramework(address, name) ? FRAMEWORK_WIDTHS : widths) {
        await page.setViewport({ width, height });
        await page.goto(site + address);
        await wait(250);
        if (style) await page.evaluate(addStyle, style);
        await wait(250);
        const found = await page.evaluate(findProblems);
        problems.push(...found.map((text) => `${address} ${width}, ${name}: ${text}`));
        count++;
      }
    }
    await page.close();
  };
  await Promise.all(SITUATIONS.map(visit));
  return { checked: `${count} views`, problems };
});
