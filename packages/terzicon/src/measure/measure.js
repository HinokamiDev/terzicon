// Measures a website from its address alone: the typeface of the menu, colors, corners and the logo.
import { MeasureError, wait } from './browser.js';
import { probeColors, probeLogo } from './probe-logo.js';
import { probePage, scrollThrough, showIcon, showLogo } from './probe-page.js';
import { probeTypeface } from './probe-typeface.js';

const COUNTED = [
  'menuFonts',
  'allFonts',
  'textColors',
  'iconColors',
  'buttonCorners',
  'buttonColors',
  'imageCorners',
  'fieldCorners',
  'cardCorners',
  'areaColors',
];

/** Two looks at the same page. Sliders and late images must not change the result. */
function mergeLooks(first, second) {
  const merged = { ...(second?.hasLogo && !first.hasLogo ? second : first) };
  for (const key of COUNTED) {
    if (key === 'menuFonts' && Object.keys(first.menuFonts).length) {
      merged.menuFonts = first.menuFonts;
      continue;
    }
    merged[key] = { ...first[key] };
    for (const [name, count] of Object.entries(second?.[key] || {})) {
      merged[key][name] = Math.max(merged[key][name] || 0, count);
    }
  }
  return merged;
}

/** Icon fonts are not the typeface of the brand. */
const ICON_FONT = /icon|awesome|swiper|symbol/i;

async function inEmptyPage(browser, probe, png) {
  const page = await browser.newPage();
  try {
    return await page.evaluate(probe, `data:image/png;base64,${png}`);
  } finally {
    await page.close();
  }
}

async function measureLogo(browser, page) {
  await page.evaluate(showLogo);
  await wait(900);
  const loaded = await page.evaluate(() => {
    const image = document.querySelector('#terzicon-logo img');
    return !image || image.naturalWidth > 1;
  });
  const enlarged = await page.screenshot({ x: 150, y: 150, width: 1140, height: 600 });
  await page.evaluate(() => document.getElementById('terzicon-logo').remove());
  if (!loaded) return null;
  const logo = await inEmptyPage(browser, probeLogo, enlarged);
  if (logo && !logo.empty && logo.thickness) return logo;

  // Some logos only show in place, for example when their color comes from the header.
  const box = await page.evaluate(() => {
    const { x, y, width, height } = (
      document.querySelector('[data-logo]') || document.body
    ).getBoundingClientRect();
    return { x: Math.max(0, x - 4), y: Math.max(0, y - 4), width: width + 8, height: height + 8 };
  });
  const scale = Math.min(5, 1100 / box.width) / 2;
  return inEmptyPage(browser, probeLogo, await page.screenshot({ ...box, scale }));
}

/** Colors of the icon in the browser tab. It is where a brand is most itself. */
async function measureIcon(browser, page, address) {
  const loaded = await page.evaluate(showIcon, address).catch(() => false);
  const png = loaded && (await page.screenshot({ x: 0, y: 0, width: 256, height: 256 }));
  await page.evaluate(() => document.getElementById('terzicon-icon')?.remove());
  return png ? inEmptyPage(browser, probeColors, png) : [];
}

/** Weights that text next to an icon may have, whether the page we saw uses them or not. */
const TEXT_WEIGHTS = ['300', '400', '500', '600', '700'];

/**
 * @param {object} browser  from openBrowser
 * @param {string} url
 * @param {object} [options]
 * @param {'light' | 'dark'} [options.theme]
 * @param {(png: string) => void} [options.onHeader]  gets a picture of the header, as base64
 * @returns {Promise<object>} raw counts; settings.js turns them into a brand
 */
export async function measure(browser, url, { theme, settle = 5000, onHeader } = {}) {
  const page = await browser.newPage({ theme });
  try {
    await page.setViewport({ width: 1440, height: 900, scale: 2 });
    const status = await page.goto(url);
    if (status === 404 || status === 410) throw new MeasureError('no-page');
    if ([401, 403, 429, 503].includes(status)) throw new MeasureError('bot-check');
    if (status >= 400) throw new MeasureError('failed', `(HTTP ${status})`);
    await wait(settle);
    const first = await page.evaluate(probePage);
    await page.evaluate(scrollThrough).catch(() => {});
    await wait(settle * 0.36);
    const second = await page.evaluate(probePage).catch(() => null);

    const result = { url, finalUrl: page.url(), status, ...mergeLooks(first, second) };
    if (!Object.keys(result.menuFonts).length) {
      result.withoutMenu = true;
      result.menuFonts = result.allFonts;
    }
    const hasText = Object.keys(result.menuFonts).length > 0;
    if (!hasText) throw new MeasureError('bot-check');

    onHeader?.(await page.screenshot({ x: 0, y: 0, width: 1440, height: 260 }));

    const [menuFont] = Object.entries(result.menuFonts)
      .filter(([font]) => !ICON_FONT.test(font))
      .sort((a, b) => b[1] - a[1])[0];
    const [family, weight] = menuFont.split('|');
    result.family = family;
    result.menuWeight = +weight;
    result.typeface = await page.evaluate(probeTypeface, {
      stack: result.stacks[family],
      weights: [...new Set([weight, ...TEXT_WEIGHTS])].sort((a, b) => a - b),
    });

    const logoIsThere = await page.evaluate(() => !!document.querySelector('[data-logo]'));
    result.iconColorShares = await measureIcon(browser, page, result.iconUrl);
    if (result.hasLogo && logoIsThere) result.logo = await measureLogo(browser, page);
    return result;
  } finally {
    await page.close();
  }
}
