import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Canned food', tr: 'Konserve' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['tin', 'can', 'preserved food', 'tinned'],
    tr: ['teneke kutu', 'hazır yemek', 'uzun ömürlü', 'salça kutusu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 8.4, 17.2, 13.6), evenRadius(p, 1.8))],
    solid: [
      path(
        [
          [3.2, 4.8],
          [17, 1.9],
          [17.6, 4.4],
          [3.8, 7.3],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    dots: [
      'M6.8 15.2C8.4 12.6 12.4 12.6 14 14.6L17 12.6V17.8L14 15.8C12.4 17.8 8.4 17.8 6.8 15.2z',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'canned food', 'can', 'tin', 'tinned food', 'preserves', 'pantry', 'food drive',
    'non perishable', 'soup can', 'canned tomato', 'grocery', 'emergency supplies', 'can opener',
    'tuna', 'baked beans', 'sardines', 'too lazy to cook', 'pull tab lid', 'survival food', 'spam',
    'shelf stable', 'metal container for food', 'earthquake kit food', 'heat and eat',
  ],
  tr: [
    'konserve', 'konserve kutusu', 'teneke kutu', 'hazır gıda', 'konserve domates', 'kiler',
    'uzun ömürlü gıda', 'erzak', 'gıda bağışı', 'teneke', 'kapalı kutu yiyecek', 'market',
    'ton balığı kutusu', 'acil erzak', 'konserve açacağı', 'bezelye konservesi', 'mısır konservesi',
    'barbunya pilaki kutusu', 'deprem çantası', 'afet erzağı', 'sardalya', 'ton balığı',
    'yemek yapmaya üşendim', 'öğrenci evi yemeği', 'kapağı halkalı kutu', 'bozulmayan yiyecek',
    'kedi maması kutusu', 'bakliyat gıda reyonu', 'kamp yemeği', 'aç ısıt ye',
  ],
};
