import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Razor', tr: 'Tıraş' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['shave', 'razor blade', 'beard', 'shaving'],
    tr: ['jilet', 'tıraş bıçağı', 'sakal kes', 'ağda yerine'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3, 2.4],
          [21, 2.4],
          [19.4, 10],
          [4.6, 10],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: p.simple ? ['M7.4 6.2H16.6'] : ['M6.6 5.2H17.4M7.4 7.8H16.6'].slice(0, 1),
    solid: [
      path(
        [
          [9.4, 9.6, 0],
          [14.6, 9.6, 0],
          [13.6, 13.4, 0.4],
          [14, 22],
          [10, 22],
          [10.4, 13.4, 0.4],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    lines: [],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'razor', 'shaver', 'shaving', 'shave', 'razor blade', 'safety razor', 'straight razor',
    'grooming', 'beard trim', 'barber razor', 'hair removal', 'men care', 'cut myself shaving',
    'disposable razor', 'barbershop', 'shaving foam', 'leg shaving', 'mustache trim', 'stubble',
    'clean shaven', 'aftershave', 'hot towel shave', 't shaped blade', 'bathroom blade',
  ],
  tr: [
    'tıraş bıçağı', 'jilet', 'ustura', 'tıraş', 'tıraş ol', 'sakal kesmek', 'berber usturası',
    'keskin bıçak tıraş', 'erkek bakımı', 'epilasyon bıçağı', 'sinek kaydı', 'tıraş makinesi',
    'sakal tıraşı', 'tüy almak', 'traş bıçağı yedeği', 'sakalım çok uzadı', 'yüzümü kestim',
    'permatik', 'kullan at bıçak', 'tıraş köpüğü', 'bıyık düzeltme', 'berbere gitmek',
    'tıraş takımı', 'bacak tüyü alma', 'saplı jilet', 'tıraş losyonu', 'perdah',
    'banyodaki keskin alet', 'damat tıraşı',
  ],
};
