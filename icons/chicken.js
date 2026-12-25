import { circle } from '#draw';

export const about = {
  name: { en: 'Chicken', tr: 'Tavuk' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['drumstick', 'chicken leg', 'fried chicken', 'poultry'],
    tr: ['but', 'tavuk budu', 'kızarmış tavuk', 'beyaz et'],
  },
};

export function draw(p) {
  return {
    body: [
      'M7.6 16.4C6.4 12.8 6.8 8 9.6 5C12.6 1.8 17.6 1.6 20.2 4.2C22.8 6.8 22.4 11.8 19.2 14.6C16.2 17.4 11.4 17.8 7.6 16.4z',
    ],
    lines: ['M8.4 15.6L6 18'],
    solid: [circle(4, 17.4, 2.1), circle(6.6, 20, 2.1)],
    details: p.simple ? null : ['M14.2 5.8C16.8 5.6 18.4 7.2 18.2 9.8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crispy chicken', 'chicken bucket', 'white meat', 'chicken wings', 'grilled chicken',
    'finger food', 'chicken menu', 'roast chicken', 'contains chicken', 'chicken dishes',
    'meat on a bone', 'takeaway chicken', 'poultry leg', 'drumstick', 'chicken leg',
    'fried chicken', 'chicken', 'turkey leg', 'meat', 'hungry', 'bbq', 'roast', 'bone in',
    'food order', 'hen', 'fowl', 'chicken meat', 'farm bird', 'cluck', 'free range', 'chicken dish',
    'coop', 'chick mother',
  ],
  tr: [
    'tavuk yemekleri', 'piliç', 'tavuklu', 'çıtır tavuk', 'elle yenen but', 'bütün tavuk',
    'tavuk döner', 'kümes hayvanı', 'tavuk ürünleri', 'kovada tavuk', 'ızgara tavuk', 'tavuk menü',
    'canım çıtır tavuk çekti', 'fırında tavuk', 'tavuk butu', 'but', 'baget', 'kemikli tavuk',
    'kızarmış tavuk', 'tavuk', 'kanat but', 'fast food tavuk', 'et yemeği', 'acıktım', 'mangal',
    'piliç but', 'yemek siparişi', 'hindi budu', 'canlı tavuk', 'tavuk eti', 'tavuk başı',
    'yumurtlayan', 'gıdak', 'çiftlik', 'köy tavuğu', 'tavuk yemeği', 'tavuklu menü', 'gezen tavuk',
    'kümes', 'hindi değil tavuk',
  ],
};
