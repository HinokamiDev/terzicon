import { circle, evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Plate', tr: 'Tabak' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'food'],
  words: {
    en: ['dinner plate', 'tableware', 'place setting', 'dinnerware'],
    tr: ['servis tabağı', 'sofra', 'yemek takımı', 'porselen'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 6.4)],
    details: [circle(12, 12, p.simple ? 2.2 : 2.7)],
    solid: [
      path(rect(2, 3, 1.2, 6), noRadius(p)) + path(rect(3.8, 3, 1.2, 6), noRadius(p)),
      path(rect(2, 7.6, 3, 2.4), noRadius(p)),
      path(rect(2.6, 9, 1.8, 12), noRadius(p)),
      path(
        [
          [22, 3, 0],
          [22, 21, 0],
          [20.2, 21, 0],
          [20.2, 13.4, 0],
          [19.4, 13, 0.4],
          [19.6, 6.4, 1],
        ],
        evenRadius(p, 1),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plates', 'dish', 'dishes', 'porcelain plate', 'ceramic plate', 'side plate', 'soup plate',
    'dinner set', 'crockery', 'table setting', 'plate with fork and knife',
    'round thing you eat from', 'kitchenware', 'set the table', 'serving plate', 'cover charge',
    'china set', 'food dish', 'homeware for dining',
  ],
  tr: [
    'tabaklar', 'yemek tabağı', 'porselen tabak', 'pasta tabağı', 'çorba tabağı', 'çukur tabak',
    'düz tabak', 'tabak takımı', 'sofra takımı', 'yemek servisi', 'çatal bıçak ortasında tabak',
    'yuvarlak iç içe daire', 'yemek konan kap', 'üstünde yemek yenen', 'mutfak eşyası', 'sofra kur',
    'seramik tabak', 'cam tabak', 'servis açılışı', 'kuver', 'zücaciye', 'bulaşık tabak',
    'tabak çanak', 'yemek seti', 'davet sofrası',
  ],
};
