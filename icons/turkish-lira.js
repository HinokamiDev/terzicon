import { circle } from '#draw';

export const about = {
  name: { en: 'Turkish lira', tr: 'Lira' },
  label: { en: 'Amount', tr: 'Tutar' },
  topic: 'Payment',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['lira', 'coin', 'loan', 'finance', 'amount'],
    tr: ['tl', 'türk lirası', 'kredi', 'finans', 'faiz'],
  },
  aliases: { sfSymbols: ['turkishlirasign.circle', 'turkishlirasign'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      !p.sharp ? 'M10.6 6.6V17.4C14 17.4 16.2 15.6 16.2 12.6' : 'M10.6 6.6V17.4H13L16.2 14.4V12.4',
      'M7.8 12.2L13.6 9M7.8 15.2L13.6 12',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turkish lira', 'try', 'lira sign', 'tl symbol', 'turkish currency', 'price in lira', 'amount',
    'lira coin', 'cost', 'finance', 'currency symbol', 'how much in turkish money',
    'money used in turkey', 'local currency turkey', 'try currency', 'pay in lira', 'turkish money',
    'convert to lira', 'price in turkey', 'coin with double stroke', 'total in tl', 'kurus',
    'exchange to lira',
  ],
  tr: [
    'lira', 'tl', 'türk lirası', 'lira işareti', 'tl sembolü', 'fiyat', 'türk parası', 'kaç lira',
    'ücret', 'tutar', 'finans', 'kredi faizi', 'lira ile öde', 'bozuk para', 'kaç para',
    'fiyatı ne kadar', 'ne kadar tuttu', 'yerli para birimi', 'liralık', 'kuruş',
    'türk lirasına çevir', 'para birimi seç', 'üstü çift çizgili harf', 'memleket parası',
    'lirayla satılıyor mu', 'ödenecek miktar', 'madeni para', 'döviz değil yerli',
  ],
};
