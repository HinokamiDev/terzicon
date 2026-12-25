import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Bank check', tr: 'Çek' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['cheque', 'signed payment', 'chequebook'],
    tr: ['banka çeki', 'senet', 'imzalı ödeme', 'çek defteri'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5, 20, 14), evenRadius(p, 2))],
    details: [
      'M5.8 9.4H12',
      'M5.8 14.6H8.6',
      'M12 15C13.2 12.6 14.4 12.6 14.4 14.2S16 15.2 18.4 13.6',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'check', 'checkbook', 'write a cheque', 'cash a check', 'pay by cheque', 'post dated cheque',
    'bounced cheque', 'paper with signature line', 'promissory note', 'bank draft',
    'deposit a check', 'cheque tracking', 'endorse', 'payment order', 'signed slip of money',
    'cheque number', 'customer cheques', 'cheque due date', 'written payment',
  ],
  tr: [
    'çek yaprağı', 'çek defterim', 'çek karnesi', 'çekle ödeme', 'vadeli çek', 'çek yazmak',
    'çek kesmek', 'çek bozdurmak', 'çek tahsilatı', 'karşılıksız çek', 'imzalı kâğıt ödeme',
    'üstünde imza çizgisi olan yaprak', 'tutar yazılan banka kâğıdı', 'ileri tarihli ödeme', 'bono',
    'çek takibi', 'çek portföyü', 'keşide', 'ciro etmek', 'çek teslim al', 'ödeme emri',
    'banka çek yaprağı', 'müşteriden alınan çek', 'çek vadesi', 'yazılı ödeme sözü', 'elden çek',
  ],
};
