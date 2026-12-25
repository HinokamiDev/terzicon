import { round } from '#draw';

export const about = {
  name: { en: 'Menu', tr: 'Menü' },
  hint: { en: 'The whole menu opens.', tr: 'Bütün menü açılıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: [
      'hamburger menu',
      'hamburger',
      'nav',
      'navigation',
      'main menu',
      'open menu',
      'toggle menu',
    ],
    tr: ['hamburger menü', 'üç çizgi', 'gezinme', 'ana menü', 'menüyü aç'],
  },
  aliases: { sfSymbols: ['line.3.horizontal'] },
};

export function draw(p) {
  const start = p.roundCaps ? 3 + p.weight / 2 : 3;
  return {
    lines: [`M${start} 6H${24 - start}M${start} 12H${24 - start}M${start} 18H${24 - start}`],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  'three-lines': {
    name: { en: 'Menu, three lines', tr: 'Menü, üç çizgi' },
    words: { en: ['hamburger'], tr: [] },
    draw,
  },
  stepped: {
    name: { en: 'Menu, stepped', tr: 'Menü, kademeli' },
    words: { en: ['staggered menu'], tr: ['kademeli çizgi'] },
    draw: (p) => {
      const a = p.roundCaps ? 3 + p.weight / 2 : 3;
      return {
        lines: [`M${a} 6H${24 - a}M${a} 12H${round(18.6 - a / 3)}M${a} 18H${round(13.6 - a / 3)}`],
      };
    },
  },
  'two-lines': {
    name: { en: 'Menu, two lines', tr: 'Menü, iki çizgi' },
    words: { en: ['two line menu'], tr: ['iki çizgi'] },
    draw: (p) => {
      const a = p.roundCaps ? 3 + p.weight / 2 : 3;
      return {
        lines: [`M${a} 8.2H${24 - a}M${a} 15.8H${24 - a}`],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'menu', 'hamburger menu', 'three lines', 'three bars', 'navigation menu', 'nav', 'open menu',
    'main menu', 'menu button', 'burger menu', 'navigation drawer', 'where is everything',
    'find other pages', 'stacked lines', 'three horizontal lines', 'site contents',
    'lines in the corner', 'explore the site', 'show all pages', 'top corner button',
    'browse sections', 'site map button', 'list of pages',
  ],
  tr: [
    'menü', 'hamburger menü', 'üç çizgi', 'hamburger', 'üst üste üç çizgi', 'menüyü aç', 'ana menü',
    'gezinme', 'navigasyon menüsü', 'bütün sayfalar', 'menü düğmesi', 'site menüsü',
    'yan yana çizgiler', 'seçenekleri aç', 'sayfalar nerede', 'nereden gireceğim',
    'diğer sayfalara nasıl giderim', 'aradığım bölüm nerede', 'sitenin içindekiler',
    'üç tane çubuk', 'köşedeki çizgiler', 'her şeyin olduğu yer', 'sayfa listesi', 'siteyi gez',
    'bölümleri göster', 'üç yatay çizgi', 'sol üstteki tuş', 'ana başlıklar', 'içindekiler listesi',
    'çizgili düğme', 'gezinti listesi',
  ],
};
