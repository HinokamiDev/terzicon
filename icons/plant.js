import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Plant', tr: 'Bitki' },
  topic: 'Weather and nature',
  sectors: ['home'],
  words: {
    en: ['potted plant', 'seedling', 'houseplant', 'gardening'],
    tr: ['saksı', 'saksı çiçeği', 'fide', 'bahçe', 'yeşillik'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 14.8],
          [19, 14.8],
          [17.2, 22],
          [6.8, 22],
        ],
        evenRadius(p, 1.6),
      ),
      'M12.2 9.6C12.2 4.8 15.4 2 20.6 2C20.6 7 17.4 9.6 12.2 9.6z',
      'M11.8 12C11.8 8 9 5.8 4.4 5.8C4.4 10 7.2 12 11.8 12z',
    ],
    lines: ['M12 14.8V9.4'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plant care', 'water the plants', 'pot with leaves', 'green leaves', 'indoor plant',
    'plant based', 'eco friendly', 'garden centre', 'balcony garden', 'my plant is dying',
    'growing', 'seedling', 'sprout', 'young plant', 'sapling', 'growth', 'grow', 'germination',
    'new beginning', 'beginner', 'planting', 'organic', 'two leaves', 'shoot',
  ],
  tr: [
    'çiçek ekmek', 'toprağa dikilen', 'evde yetişen çiçek', 'salon bitkisi', 'çiçeğim soldu',
    'sulamayı unuttum', 'saksıda yeşil yaprak', 'bitki bakımı', 'fidanlık', 'bitkisel', 'vegan',
    'büyüyor', 'nebat', 'balkon bahçesi', 'çevre dostu', 'filiz', 'fide', 'fidan',
    'yeni çıkan bitki', 'iki yapraklı bitki', 'tohum filizi', 'yeşeriyor', 'büyüme', 'fidan dik',
    'yeni başlayan', 'tarım', 'organik', 'filizlenme', 'bahçeye ekim', 'yeni başlangıç',
  ],
};
