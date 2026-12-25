import { circle, maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'No entry', tr: 'Girilmez' },
  topic: 'Vehicles',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['wrong way', 'do not enter', 'one way'],
    tr: ['ters yön', 'girişi olmayan yol', 'araç giremez', 'ters şerit'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    dots: [path(rect(6, 10, 12, 4, 0.5), maxRadius(p, 1.2))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'red circle white bar', 'wrong side of the road', 'no access', 'driving against traffic',
    'closed to traffic', 'authorized only', 'road sign no entry', 'entrance forbidden', 'stay out',
    'no trespassing', 'road closed',
  ],
  tr: [
    'ters yöne girmek', 'ters şeride girmek', 'giriş yasak', 'girilmez levhası',
    'kırmızı yuvarlak beyaz çizgi', 'trafiğe kapalı', 'yetkisiz giremez', 'tek yön', 'yanlış yön',
    'yol kapalı', 'buradan girilmez', 'trafik levhası', 'karşıdan gelene karşı',
  ],
};
