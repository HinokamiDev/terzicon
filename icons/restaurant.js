import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Restaurant', tr: 'Restoran' },
  topic: 'Food and drink',
  sectors: ['travel', 'food'],
  words: {
    en: ['food', 'fork and knife', 'dining', 'eat', 'meal', 'cutlery'],
    tr: ['çatal bıçak', 'yemek', 'lokanta', 'yeme içme', 'menü seç', 'açım'],
  },
  aliases: { sfSymbols: ['fork.knife'] },
};

export function draw(p) {
  return {
    lines: [
      `M4.4 ${round(2 + capInset(p))}V7.6A3.1 3.1 0 0 0 10.6 7.6V${round(2 + capInset(p))}`,
      `M7.5 ${round(2 + capInset(p))}V${round(22 - capInset(p))}`,
      `M18.6 14H14.4C14.4 8.6 15.6 4.8 18.6 3.2V${round(22 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'im hungry', 'where to eat', 'places to eat', 'restaurants near me', 'book a table',
    'reserve a table', 'dinner', 'lunch', 'cutlery set', 'silverware', 'knife', 'fork', 'utensils',
    'diner', 'eatery', 'bistro', 'food court', 'canteen', 'half board', 'buffet', 'tableware',
  ],
  tr: [
    'karnım aç', 'acıktım nerede yesem', 'ne yesek', 'yemek yemek istiyorum', 'yemek yenecek yer',
    'yakındaki restoranlar', 'masa ayırt', 'masa rezervasyonu', 'rezervasyon yap', 'akşam yemeği',
    'öğle yemeği', 'kahvaltı dahil mi', 'yarım pansiyon', 'açık büfe', 'yemekhane', 'yemekli',
    'aşevi', 'sofra', 'çatal', 'bıçak', 'kaşık', 'catering', 'çatal bıçak takımı', 'sofra takımı',
    'mutfağımız', 'aşçı', 'lezzetler',
  ],
};
