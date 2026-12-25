import { capInset, circle, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Money transfer', tr: 'Para transferi' },
  topic: 'Payment',
  sectors: ['finance'],
  words: {
    en: ['send money', 'bank transfer', 'wire', 'between accounts'],
    tr: ['havale', 'eft', 'para gönder', 'hesaplar arası'],
  },
};

export function draw(p) {
  const x = tipInset(p);
  return {
    body: [circle(12, 12, 3.7)],
    lines: [
      `M${round(2.6 + capInset(p))} 5.2H${round(21 - x)}`,
      line(
        [
          [18.8 - x * 0.3, 2.2 + x * 0.7],
          [21.4 - x, 5.2],
          [18.8 - x * 0.3, 8.2 - x * 0.3],
        ],
        noRadius(p),
      ),
      `M${round(21.4 - capInset(p))} 18.8H${round(3 + x)}`,
      line(
        [
          [5.2 + x * 0.3, 15.8 + x * 0.3],
          [2.6 + x, 18.8],
          [5.2 + x * 0.3, 21.8 - x * 0.7],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { accent: 'rest', maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'transfer money', 'pay a friend', 'send cash', 'bank wire', 'move funds', 'remittance',
    'send to iban', 'swift transfer', 'between my accounts', 'transfer funds', 'money with arrows',
    'send payment', 'send money abroad', 'request money', 'standing order', 'pay someone',
    'instant transfer', 'incoming and outgoing', 'peer to peer',
  ],
  tr: [
    'para yolla', 'para gönderme', 'havale yap', 'eft yap', 'fast ile gönder', 'ibana para at',
    'arkadaşıma para atacağım', 'anneme para göndermek istiyorum', 'borcumu yolla', 'para aktar',
    'hesaba aktarım', 'transfer yap', 'iki yönlü ok ve para', 'paralı karşılıklı oklar',
    'para alıp gönderme', 'gelen giden para', 'kendi hesabıma aktar', 'yurt dışına para',
    'swift gönderimi', 'ödeme gönder', 'para iste', 'ibana gönder', 'banka transferi', 'virman',
    'düzenli ödeme talimatı', 'kira yolla',
  ],
};
