import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Tent', tr: 'Çadır' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['camping', 'campsite', 'outdoor stay'],
    tr: ['kamp', 'kamp alanı', 'doğada konaklama'],
  },
  aliases: { sfSymbols: ['tent'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 3.8, 0.4],
          [22, 20.6, 0.6],
          [2, 20.6, 0.6],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M7.8 20.6L12 12.4L16.2 20.6'],
    lines: ['M12 4.6L13.5 2.7M12 4.6L10.5 2.7'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cloth house', 'sleep under the stars', 'sleeping bag', 'camp fire', 'holiday without a hotel',
    'triangle shelter', 'camp site', 'scout camp', 'go camping', 'festival tent', 'tents and gear',
    'tent', 'camping', 'campsite', 'camp', 'outdoors', 'glamping', 'hiking', 'camping gear',
    'shelter', 'sleep outside', 'campground', 'pitch a tent', 'adventure',
  ],
  tr: [
    'bezden ev', 'kumaş barınak', 'doğada bir gece', 'yıldızların altında uyumak', 'otelsiz tatil',
    'uyku tulumu', 'kamp ateşi', 'kampa gidiyoruz', 'oba', 'otağ', 'festival çadırı', 'tipi',
    'afet çadırı', 'barınma', 'bungalov', 'çadır kurmak', 'çadır', 'kamp', 'kamp çadırı',
    'kamp yeri', 'kampçılık', 'doğada uyumak', 'kamp yapmak istiyorum', 'açık havada konaklama',
    'outdoor', 'doğa yürüyüşü', 'piknik çadırı', 'üçgen çadır', 'tatil', 'kamp malzemeleri',
    'karavan alanı',
  ],
};
