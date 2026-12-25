// Looks for parts that overlap, stick out or scroll sideways, at every width from phone to desktop.
import { changeSettings, checkSite, wait } from './with-site.js';

const PAGES = [
  '/',
  '/tr/',
  '/icons/',
  '/docs/principles/',
  '/nope/',
  '/?changed',
  '/tr/?changed',
  '/icons/?sector=travel',
  '/icons/cart/',
  '/tr/icons/cart/',
];

/** Four changed settings make the longest command. */
const LONGEST = { ink: '#0a5c36', accent: '#c2452d', corner: '2.7', weight: '2.35' };

function findProblems() {
  const problems = [];
  const boxOf = (selector) => document.querySelector(selector)?.getBoundingClientRect();
  if (document.documentElement.scrollWidth > innerWidth) problems.push('scrolls sideways');

  const lastSector = [...document.querySelectorAll('#sectors label')].at(-1);
  const command = boxOf('#command');
  if (lastSector && command) {
    const { top, bottom, right } = lastSector.getBoundingClientRect();
    const isBeside = command.left > right;
    if (!isBeside && command.top < bottom + 8 && command.bottom > top) {
      problems.push('command covers a sector');
    }
  }

  const parts = [
    ...document.querySelectorAll(
      '.stitch-choice,.stitch-stage,.settings,.sectors,.handoff,#set li,.site-footer',
    ),
  ]
    .map((element) => ({ name: element.className || 'icon', box: element.getBoundingClientRect() }))
    .filter(({ box }) => box.width);
  parts.forEach(({ name, box }, i) => {
    for (const { name: other, box: next } of parts.slice(i + 1, i + 4)) {
      const apart =
        box.left >= next.right - 1 ||
        next.left >= box.right - 1 ||
        box.top >= next.bottom - 1 ||
        next.top >= box.bottom - 1;
      if (!apart) problems.push(`${name} overlaps ${other}`);
    }
  });
  // A label must break between words, never inside one.
  for (const label of document.querySelectorAll('.kinds label, .choice label, .tiles li, button')) {
    const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const text = walker.currentNode;
      for (const { 0: word, index } of text.data.matchAll(/[^\s-]+/g)) {
        const range = document.createRange();
        range.setStart(text, index);
        range.setEnd(text, index + word.length);
        const lines = new Set([...range.getClientRects()].map(({ top }) => Math.round(top)));
        if (lines.size > 1) problems.push(`"${word}" is split`);
      }
    }
  }
  return [...new Set(problems)];
}

await checkSite(async (site, browser) => {
  const problems = [];
  let count = 0;
  const visit = async (address) => {
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    await page.goto(site + address);
    await wait(900);
    if (address.endsWith('changed')) await page.evaluate(changeSettings, LONGEST);
    for (let width = 320; width <= 1960; width += 20) {
      await page.setViewport({ width, height: 900 });
      const found = await page.evaluate(findProblems);
      problems.push(...found.map((problem) => `${address} at ${width}: ${problem}`));
      count++;
    }
    await page.close();
  };
  await Promise.all(PAGES.map(visit));
  return { checked: `${count} layouts`, problems };
});
