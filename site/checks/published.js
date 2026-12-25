// The published site has no measuring server. Nothing on it may ask for one, and the made-up brands
// must do what measuring does: dress the site, say why, and go into the command. With the local
// server the address box is there.
import { checkSite, serveSite, wait } from './with-site.js';

/** Every request that leaves the page is written down. */
function watchRequests() {
  window.requested = [];
  const { fetch: original } = window;
  window.fetch = (address, ...rest) => {
    window.requested.push(String(address));
    return original(address, ...rest);
  };
}

const readLook = () => {
  const style = getComputedStyle(document.documentElement);
  const strip = document.querySelector('.shop-name');
  return {
    look: ['--paper', '--ink', '--accent', '--corner'].map((key) => style.getPropertyValue(key)),
    drawing: document.querySelector('#shop').innerHTML,
    command: document.querySelector('#command').textContent,
    sector: document.querySelector('[name=sector]:checked')?.value,
    strip: strip?.checkVisibility() ? strip.textContent.trim() : '',
    reasons: [...document.querySelectorAll('.fields small')].filter((e) => e.textContent).length,
    count: document.querySelectorAll('#set li').length,
  };
};

const PLAIN_SITE = {
  site: 'example.com',
  brand: {
    ink: '#1A1A1A',
    radius: 0,
    roundCaps: false,
    awning: 'flat',
    sharp: true,
    weight: 1.59,
    typeface: { family: 'system-ui', capHeight: 0.705, stems: { 400: 0.085 }, menuWeight: 400 },
  },
  reasons: [
    { id: 'ink', color: '#1A1A1A', dark: false },
    { id: 'corner', radius: 0, from: 'nothing', sharpLogo: false },
    { id: 'weight', family: 'system-ui', weight: 400, withoutMenu: true },
  ],
};

const isBoxVisible = () => !!document.querySelector('#address')?.checkVisibility();

await checkSite(
  async (site, browser) => {
    const problems = [];
    let brands = 0;
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 900 });
    for (const address of ['/', '/tr/']) {
      const report = (text) => problems.push(`${address}: ${text}`);
      await page.goto(site + address);
      await page.evaluate(() => localStorage.clear());
      await page.goto(site + address);
      await wait(500);
      await page.evaluate(watchRequests);
      if (await page.evaluate(isBoxVisible)) report('the address box is visible without a server');

      const keys = await page.evaluate(() =>
        [...document.querySelectorAll('[name=brand]')].map((input) => input.value),
      );
      if (keys.length < 5) report(`only ${keys.length} made-up brands`);
      const looks = new Set();
      for (const key of keys) {
        await page.evaluate((k) => document.getElementById(`brand-${k}`).click(), key);
        await wait(250);
        const now = await page.evaluate(readLook);
        const isOwn = key === keys[0];
        looks.add(JSON.stringify(now.look));
        if (!now.sector) report(`${key} has no sector`);
        if (!now.command.includes('--')) report(`${key} has no command`);
        if (!now.count) report(`${key} has no icons`);
        if (!isOwn && !now.strip) report(`${key} does not show its site`);
        if (!isOwn && now.reasons < 3) report(`${key} gives ${now.reasons} reasons`);
        brands++;
      }
      if (looks.size < keys.length) report('two brands look the same');
      const requested = await page.evaluate(() => window.requested);
      if (requested.length) report(`asked for ${requested}`);
    }

    const local = await serveSite();
    await page.goto(`${local.site}/`);
    await wait(300);
    if (!(await page.evaluate(isBoxVisible))) problems.push('no address box with the local server');
    // What the server answers for a plain site. The page has to take all of it.
    const measured = await page.evaluate(async (answer) => {
      window.fetch = async () => new Response(JSON.stringify(answer));
      document.querySelector('#address').value = 'example.com';
      document.querySelector('#measure').click();
      await new Promise((resolve) => setTimeout(resolve, 600));
      document.querySelector('[name=sector]').click();
      return {
        shop: document.querySelector('.shop-name')?.textContent,
        command: document.querySelector('#command').textContent,
        count: document.querySelectorAll('#set li').length,
      };
    }, PLAIN_SITE);
    if (measured.shop !== 'example') problems.push(`measured, but the shop is ${measured.shop}`);
    if (!/example\.com.*--sector \w/.test(measured.command)) {
      problems.push(`measured, but the command is ${measured.command}`);
    }
    if (!measured.count) problems.push('measured, but there are no icons');
    local.stop();
    return { checked: `${brands} brands`, problems };
  },
  { published: true },
);
