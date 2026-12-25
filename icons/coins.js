import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Coins', tr: 'Bozuk para' },
  topic: 'Payment',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['change', 'loose coins', 'savings', 'tokens'],
    tr: ['madeni para', 'para üstü', 'birikim', 'jeton'],
  },
};

export function draw(p) {
  return {
    solid: [
      [2, 18],
      [2, 13.2],
      [2, 8.4],
      [12.4, 18],
      [12.4, 13.2],
    ].map(([x, y]) => path(rect(x, y, 9.4, 3.8), evenRadius(p, 1.6))),
    body: [circle(17.2, 6, 4)],
  };
}

export const options = { accent: 'rest', maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'coin stack', 'stacked coins', 'metal money', 'small change', 'pennies', 'pocket money',
    'loyalty points', 'reward points', 'game coins', 'buy credits', 'token balance', 'gold coins',
    'pile of coins', 'round money', 'tip jar money', 'got any change', 'points earned',
    'coin balance', 'virtual currency',
  ],
  tr: [
    'bozukluk', 'madeni paralar', 'metal para', 'üst üste paralar', 'yuvarlak paralar',
    'para yığını', 'kuruş', 'ufak para', 'bozuk var mı', 'bozdurmak', 'bozuk verin',
    'kumbaralık para', 'harçlık', 'para biriktiriyorum', 'puan', 'jeton bakiyesi', 'altın sikke',
    'sikke', 'kazandığım puanlar', 'sadakat puanı', 'oyun parası', 'kredi satın al', 'bahşiş',
    'avuç dolusu para', 'para üstü bozuk', 'çil çil paralar',
  ],
};
