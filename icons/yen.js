import { circle } from '#draw';

export const about = {
  name: { en: 'Yen', tr: 'Yen' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['japanese yen', 'yen sign', 'yen coin', 'jpy'],
    tr: ['japon yeni', 'yen işareti', 'japon parası', 'jpy'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M8.6 7L12 12L15.4 7M12 12V17.4', 'M8.8 12.2H15.2M8.8 15H15.2'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'yen', 'japanese money', 'japan currency', 'yen symbol', 'yen coin', 'jpy', 'price in yen',
    'pay in yen', 'money for japan', 'exchange yen', 'chinese yuan sign', 'rmb',
    'japan travel money', 'yen rate', 'tokyo prices', 'convert to yen', 'y with two lines',
    'letter y crossed twice', 'money they use in tokyo', 'yuan', 'renminbi', 'cny',
    'going to japan need cash', 'weak yen', 'yen to dollars', 'yen account', 'nikkei currency',
    'how many yen',
  ],
  tr: [
    'yen', 'japon yeni', 'japon parası', 'yen kaç lira', 'yen işareti', 'japonya para birimi',
    'yen bozdur', 'yen al', 'yenle öde', 'jpy', 'japonya fiyatı', 'tokyo harçlığı', 'yuan işareti',
    'çin parası', 'yen kuru', 'japon para simgesi', 'japonyaya gidiyorum para lazım',
    'y harfine iki çizgi', 'iki çizgili y', 'japonların parası', 'çinlilerin parası',
    'japon borsası parası', 'yen hesabı aç', 'yen cinsinden ödeme', 'yen düştü mü', 'yen banknot',
    'osaka gezisi bütçesi',
  ],
};
