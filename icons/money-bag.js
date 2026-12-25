import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Money bag', tr: 'Para kesesi' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['loan', 'budget', 'earnings', 'sack of money'],
    tr: ['kredi', 'para çantası', 'bütçe', 'kazanç'],
  },
};

export function draw(p) {
  return {
    body: [
      'M8.8 7.2H15.2C18.8 10 21 13.4 21 16.8C21 20.2 18.8 22 15.6 22H8.4C5.2 22 3 20.2 3 16.8C3 13.4 5.2 10 8.8 7.2z',
    ],
    solid: [
      path(
        [
          [7.2, 2],
          [16.8, 2],
          [14.8, 5.8],
          [9.2, 5.8],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: ['M11 10.4V18.4C13.8 18.4 15.4 17 15.4 14.8', 'M8.8 14.4L14 11.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'money bag', 'sack of money', 'wealth', 'savings', 'cash sack', 'fortune', 'earnings',
    'jackpot', 'funding', 'capital', 'treasure', 'make money', 'dollar bag', 'rich', 'riches',
    'funds', 'budget', 'prize money', 'salary',
  ],
  tr: [
    'para kesesi', 'para çuvalı', 'para torbası', 'birikim', 'servet', 'zenginlik', 'kazanç',
    'büyük ikramiye', 'fon', 'sermaye', 'hazine', 'gelir', 'dolu kese', 'ağzı bağlı torba',
    'para kazan', 'dolar işaretli torba', 'zengin', 'büyük ödül', 'ikramiye', 'bütçe',
    'hazine parası', 'çok para', 'maaş',
  ],
};
