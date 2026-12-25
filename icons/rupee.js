import { circle } from '#draw';

export const about = {
  name: { en: 'Rupee', tr: 'Rupi' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['indian rupee', 'rupee sign', 'rupee coin', 'inr'],
    tr: ['hindistan rupisi', 'hint parası', 'rupi işareti', 'inr'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: [
      'M8.6 6.9H15.4M8.6 10.4H15.4',
      'M8.6 6.9H10.2C14.6 6.9 14.6 13.8 10.2 13.8H8.8L13 17.5',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rupee', 'indian money', 'india currency', 'rupee symbol', 'rupee coin', 'inr',
    'price in rupees', 'pay in rupees', 'money for india', 'exchange rupees', 'rupee rate',
    'convert to rupees', 'india travel money', 'rs sign', 'delhi prices', 'indian cash',
    'mumbai prices', 'r with two lines', 'send money to india', 'bharat currency', 'lakh', 'crore',
    'paisa', 'rupaya', 'upi payment', 'pakistani rupee', 'bollywood country money',
    'how much in rupees',
  ],
  tr: [
    'rupi', 'hindistan parası', 'hint parası', 'rupi kaç lira', 'rupi işareti',
    'hindistan para birimi', 'rupi bozdur', 'rupi al', 'rupiyle öde', 'inr', 'hindistan fiyatı',
    'rupi kuru', 'hint para simgesi', 'hindistan gezisi parası', 'rupi madeni para', 'hint rupisi',
    'mumbai parası', 'taç mahal gezisi bütçesi', 'rupiye çevir', 'üstü çift çizgili r',
    'hintlilerin parası', 'delhi pazarı fiyatı', 'rs işareti', 'bollywood ülkesinin parası',
    'hindistana para gönder', 'hindistandan sipariş fiyatı', 'pakistan rupisi', 'nepal parası',
    'yüz rupi', 'rupi cinsinden ödeme',
  ],
};
