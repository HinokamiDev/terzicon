import { circle } from '#draw';

export const about = {
  name: { en: 'Dollar', tr: 'Dolar' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['usd', 'foreign currency', 'exchange rate'],
    tr: ['döviz', 'dolar kuru', 'amerikan parası'],
  },
  aliases: { sfSymbols: ['dollarsign.circle', 'dollarsign'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: [
      'M15.3 9.3C15.1 7.9 13.7 7.2 12 7.2C10.1 7.2 8.7 8.1 8.7 9.6C8.7 13 15.4 11 15.4 14.4C15.4 15.9 13.9 16.8 12 16.8C10.2 16.8 8.8 16 8.6 14.6',
      'M12 5V19',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dollar sign', 'us dollar', 's with a line', 'bucks', 'american money', 'greenback', 'currency',
    'choose currency', 'change currency', 'pay in dollars', 'price in dollars',
    'convert to dollars', 'how much in dollars', 'us currency', 'forex', 'dollar bill',
    'money exchange', 'dollar account', 'cash in usd', 'dollar rate',
  ],
  tr: [
    'dolar işareti', 's harfi üstü çizgili', 'abd doları', 'amerikan doları', 'dolar kaç tl',
    'dolar kaç lira', 'dolar ne kadar oldu', 'dolar al', 'dolar bozdur', 'döviz kuru',
    'döviz bürosu', 'döviz hesabı', 'kur çevir', 'para birimi', 'para birimi seç',
    'dolar cinsinden fiyat', 'dolarla öde', 'yurt dışı alışveriş', 'amerikan parasıyla ne kadar',
    'yeşil banknot', 'dolar hesabı', 'yabancı para', 'uluslararası ödeme', 'dolar fiyatı',
    'dolar yükseldi mi',
  ],
};
