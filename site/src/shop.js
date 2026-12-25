// The shop page of the stitch: made up, but built like a real one. It takes the paper, the colors, the
// corners and, for the made-up brands, the typeface of the brand that is chosen.
import { exampleBrands } from './example-brands.js';
import { texts } from './i18n.js';
import { OWN_LOOK, drawStitched, paperOf, readableOn, settingsOf } from './look.js';

const PHOTOS = {
  terzicon: 'cap-red',
  fennel: 'cap-red',
  quill: 'cap-back',
  nimbus: 'cap-back',
};

/** What the page needs to know about a choice. `shot` is a picture of the header of a measured site. */
export function shopFor({ brand, site, example, overrides, shot }, language) {
  const text = texts[language];
  const made = !site && exampleBrands[example];
  const isOwnLook = example === OWN_LOOK && !Object.keys(overrides).length;
  const name = site
    ? site.replace(/^www\./, '').split('.')[0]
    : made?.name || (isOwnLook ? 'Terzicon' : text.shopName);
  const accent = brand.accent || brand.ink;
  /** A font, and for some brands how its name is spaced. */
  const nameCss = (made && made.css.name) || '700 1.4em Archivo, system-ui, sans-serif';
  return {
    name,
    isNamed: !!site || !!made || isOwnLook,
    menu: text.shopMenu,
    photo: PHOTOS[made || isOwnLook ? example : ''] || 'cap-black',
    shot,
    nameCss,
    style: {
      '--shop-paper': paperOf(brand),
      '--shop-ink': brand.ink,
      '--shop-accent': accent,
      '--shop-on-accent': readableOn(accent),
      '--shop-corner':
        made && overrides.corner === undefined
          ? made.css.corner
          : `${(settingsOf(brand).corner * 6).toFixed(1)}px`,
      '--shop-round': `${(settingsOf(brand).corner * 6).toFixed(1)}px`,
      '--shop-title': nameCss.split(';')[0],
      '--shop-text': (made && made.css.menu) || '500 1em Archivo, system-ui, sans-serif',
    },
  };
}

/** The page with every icon drawn for the brand. stitch.js draws them again as the thread moves. */
export function drawShop({ name, nameCss, menu, photo, shot, style }, brand, language) {
  const text = texts[language];
  const icon = (key, width, state = 'default') =>
    `<i data-stitch="${key}" data-width="${width}" data-state="${state}">${drawStitched(brand, key, { width, state }, 1)}</i>`;
  const css = Object.entries(style)
    .map(([key, value]) => `${key}:${value.replaceAll('"', "'")}`)
    .join(';');
  const words = menu.map((word) => `<span>${word}</span>`).join('');
  const header = shot
    ? `<img class="shop-shot" src="${shot}" alt="" width="1440" height="260">`
    : `<div class="shop-header">${icon('menu', 26)}${icon('search', 26)}<b class="shop-name" style="font:${nameCss.replaceAll('"', "'")}">${name.replace(/[<>&"]/g, '')}</b><span class="shop-menu">${words}</span><span class="shop-tools">${icon('account', 26)}${icon('cart', 26, 'badge')}</span></div>`;
  const services = ['delivery', 'return', 'store', 'gift']
    .map((key, i) => `<li>${icon(key, 52)}<span>${text.shopServices[i]}</span></li>`)
    .join('');
  const buttons = `<p class="shop-buttons"><span class="shop-buy">${icon('cart', 24, 'text')} ${text.shopBuy}</span><span class="shop-save">${icon('favorite', 28, 'selected')}</span></p>`;
  const info = `<div class="shop-info"><p class="shop-title">${text.shopProduct}</p><p class="shop-price">${text.shopPrice}</p><ul>${services}</ul>${buttons}</div>`;
  return `<div class="shop" style="${css}">${header}<div class="shop-product"><img src="/shop/${photo}.webp" alt="" width="996" height="800">${info}</div></div>`;
}
