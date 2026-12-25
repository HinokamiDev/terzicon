import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Bucket', tr: 'Kova' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['pail', 'water bucket', 'cleaning bucket'],
    tr: ['su kovası', 'temizlik kovası', 'saplı kova'],
  },
};

/** A pail with its handle up; the wave says water, where the paint bucket drips. */
export function draw(p) {
  const top = round(2 + p.weight / 2);
  return {
    body: [
      path(
        [
          [2.6, 9.6, 0.5],
          [21.4, 9.6, 0.5],
          [18.6, 22],
          [5.4, 22],
        ],
        evenRadius(p, 2),
      ),
    ],
    lines: [`M4.6 9.8C5.2 5.6 8.2 ${top} 12 ${top}C15.8 ${top} 18.8 5.6 19.4 9.8`],
    details: [
      p.simple
        ? 'M3.8 15.8C6.6 13.6 9.2 13.6 12 15.6C14.8 17.6 17.4 17.6 20.2 15.4'
        : 'M3.8 15.8C5.2 14.4 7.2 14.4 8.6 15.6C10 16.8 11.6 16.8 13 15.6C14.4 14.4 16 14.4 17.2 15.4C18.2 16.2 19.2 16.2 20.2 15.4',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bucket', 'pail', 'water bucket', 'cleaning bucket', 'plastic bucket', 'metal bucket',
    'bucket of water', 'carry water', 'fill the bucket', 'mop bucket', 'bucket with a handle',
    'wash the floor', 'soapy water', 'wash the car by hand', 'catch the leak', 'roof is leaking',
    'water the garden', 'household supplies', 'water is dripping', 'leaky ceiling',
    'thing you carry water in', 'fetch water from the well', 'milk the cow', 'ice bucket',
    'champagne bucket', 'galvanized pail', 'bucket list', 'kick the bucket', 'empty the bucket',
    's3 bucket',
  ],
  tr: [
    'kova', 'su kovası', 'temizlik kovası', 'plastik kova', 'metal kova', 'saplı kova',
    'bir kova su', 'su taşımak', 'kovayı doldur', 'paspas kovası', 'yer silme kovası', 'sabunlu su',
    'arabayı elde yıkamak', 'damlayan yere koymak', 'çatı akıtıyor', 'bahçe sulamak',
    'ev gereçleri', 'bakraç', 'helke', 'tavan damlatıyor', 'su kesildi doldurayım',
    'içine su konan kulplu şey', 'hayvana su vermek', 'kuyudan su çekmek', 'sitil', 'leğen kova',
    'yoğurt kovası', 'inşaat kovası', 'galvaniz kova', 'buz kovası', 'şampanya kovası',
    'süt sağma kabı', 'bulaşık suyu', 'ağzı geniş kulplu kap',
  ],
};
