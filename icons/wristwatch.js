import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Wristwatch', tr: 'Kol saati' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'electronics'],
  words: {
    en: ['watch', 'analog watch', 'timepiece'],
    tr: ['saat modelleri', 'erkek saat', 'kadın saat', 'analog saat'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 7.2)],
    solid: [
      path(
        [
          [8.4, 2],
          [15.6, 2],
          [16.2, 5.4, 0],
          [7.8, 5.4, 0],
        ],
        evenRadius(p, 1),
      ),
      path(
        [
          [7.8, 18.6, 0],
          [16.2, 18.6, 0],
          [15.6, 22],
          [8.4, 22],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: ['M12 8.4V12.2L14.2 13.8'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'watch', 'wristwatch', 'timepiece', 'analog watch', 'wrist watch', 'time', 'accessory',
    'watch strap', 'luxury watch', 'wear', 'clock on wrist', 'mens watch', 'womens watch',
    'my watch stopped', 'watch repair', 'watch battery', 'swiss watch', 'chronograph',
    'leather strap', 'self winding', 'water resistant', 'thing on your wrist', 'watchmaker',
    'dial and hands', 'gift for dad',
  ],
  tr: [
    'kol saati', 'saat', 'bileklik saat', 'kordonlu saat', 'akrep yelkovan', 'saat modelleri',
    'kadın saati', 'erkek saati', 'analog saat', 'saat kaç', 'bileğe takılan', 'aksesuar',
    'saat kordonu', 'zaman', 'şık saat', 'saatim durdu', 'pili biten saat', 'saat tamiri', 'saatçi',
    'koldaki saat', 'kronograf', 'otomatik saat', 'kurmalı saat', 'kadranı çizilmiş',
    'hediyelik saat', 'isviçre saati', 'dedemin saati', 'su geçirmez saat', 'deri kayışlı',
    'saat ve aksesuar', 'kolumdaki zaman gösteren',
  ],
};
