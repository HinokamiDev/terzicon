import { circle, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Savings', tr: 'Tasarruf' },
  topic: 'Payment',
  sectors: ['automotive', 'finance'],
  words: { en: ['piggy bank', 'save money'], tr: ['kumbara', 'birikim', 'ekonomi'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4.4, 9],
          [8.4, 5.6],
          [13.6, 5.6],
          [17.8, 3, 0.3],
          [17.6, 7.2, 0.6],
          [19.4, 10, 0.4],
          [22, 10.6],
          [22, 15.2],
          [19.2, 16],
          [17.6, 18, 0.4],
          [17.6, 21.2],
          [13.8, 21.2],
          [13.8, 19.2, 0.2],
          [10, 19.2, 0.2],
          [10, 21.2],
          [6.2, 21.2],
          [6.2, 18, 0.4],
          [2.8, 14],
        ],
        maxRadius(p, 2),
      ),
    ],
    details: p.simple ? null : ['M8.6 9.4H12.2'],
    dots: [circle(16.2, 11, 1.15)],
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  'piggy-bank': {
    name: { en: 'Savings, piggy bank', tr: 'Tasarruf, kumbara' },
    words: { en: ['piggy bank'], tr: ['kumbara'] },
    draw,
  },
  cash: {
    name: { en: 'Savings, cash', tr: 'Tasarruf, para' },
    words: { en: ['lower cost'], tr: ['azalan masraf', 'düşük maliyet'] },
    mark: { base: 'cash', sign: 'down' },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'savings', 'piggy bank', 'save money', 'saving', 'money box', 'budget', 'economy', 'nest egg',
    'my savings', 'set aside money', 'thrift', 'discount savings', 'put money aside',
    'rainy day fund', 'pink pig with slot', 'coin bank', 'spend less', 'cut costs',
    'how much do i save', 'deposit account', 'frugal', 'money jar', 'save up for something',
    'saver plan',
  ],
  tr: [
    'tasarruf', 'kumbara', 'birikim', 'para biriktir', 'domuz kumbara', 'tutumlu', 'avantaj',
    'ekonomi', 'kazanç', 'birikimlerim', 'para artırmak istiyorum', 'indirimle kazan',
    'hedef birikim', 'cepte kalsın', 'kenara para koymak', 'harçlığımı atıyorum', 'zor günler için',
    'üç kuruş artırayım', 'az harca', 'bütçe', 'masraftan kıs', 'içine bozukluk atılan', 'domuzcuk',
    'yatırım hesabı', 'ne kadar cebimde kalır', 'vadeli hesap', 'daha az ödeyeyim', 'iktisat',
    'idareli kullan', 'ay sonunu getir',
  ],
};
