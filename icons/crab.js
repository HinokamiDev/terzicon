import { circle, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Crab', tr: 'Yengeç' },
  topic: 'Weather and nature',
  sectors: ['travel', 'food', 'books'],
  words: {
    en: ['crustacean', 'shellfish', 'cancer zodiac'],
    tr: ['pavurya', 'kabuklu', 'yengeç burcu'],
  },
};

/** Wide shell, two raised pincers, eyes on stalks. */
export function draw() {
  // The pincers lean outward, so that the eyes stand free between them.
  const claw =
    'M4 10.4C2 9.4 1.2 7 1.6 4.8C1.9 3.2 2.8 2.1 4.2 1.6C3.8 3.2 4 4.6 4.6 5.8C5.3 4.7 6.2 4 7.6 3.8C8.2 6.6 6.8 9.6 4 10.4z';
  const legs = ['M5.6 17.2C3.8 17 2.8 17.8 2.6 19.6', 'M8 19C6.6 19.4 6 20.2 6 21.4'];
  const arm = 'M3.8 9.6C3.8 11.6 4.4 12.8 5.6 13.4';
  return {
    body: [
      'M12 11C17 11 19.6 12.8 19.6 15.4C19.6 18.6 16.4 20.6 12 20.6C7.6 20.6 4.4 18.6 4.4 15.4C4.4 12.8 7 11 12 11z',
    ],
    solid: [claw, mirrorPath(claw), circle(10, 8, 1.3), circle(14, 8, 1.3)],
    lines: [arm, mirrorPath(arm)],
    fineLines: [...legs, ...legs.map(mirrorPath), 'M10 8V12M14 8V12'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crab', 'cancer zodiac', 'crustacean', 'claws', 'shellfish', 'pincers', 'beach animal',
    'blue crab', 'shellfish allergen', 'crab legs', 'crab cake', 'walks sideways', 'crab meat',
    'hermit crab', 'rock pool', 'king crab', 'seafood boil', 'pinches your toe', 'two big claws',
    'hard shell red animal', 'sideways walker', 'june july birthday', 'ten legs',
    'scuttles on sand', 'under a beach rock', 'seafood menu', 'crabby', 'eyes on stalks',
  ],
  tr: [
    'yengeç', 'yengeç burcu', 'kıskaçlı', 'deniz yengeci', 'pavurya', 'kabuklu deniz ürünü',
    'yan yan yürüyen', 'mavi yengeç', 'haziran temmuz doğumlu', 'burç yorumu yengeç',
    'sahil hayvanı', 'kabuklu alerjeni', 'kıskaç', 'yengeç eti', 'yengeç bacağı', 'kumsalda yengeç',
    'kayalıkta yengeç', 'ayağımı kıstırdı', 'iki makaslı deniz hayvanı', 'kumda yan yürüyen',
    'sert kabuklu kırmızı', 'on bacaklı', 'kabuğunun içinde yaşayan', 'kıskacıyla tutan',
    'yengeçler', 'plajda kaçan küçük hayvan', 'sahilde taş altında', 'kovayla yengeç yakalamak',
    'deniz ürünleri restoranı', 'su grubu burcu', 'küçük deniz kızı arkadaşı', 'gözü saplı hayvan',
  ],
};
