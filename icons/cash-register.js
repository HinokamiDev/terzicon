import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Cash register', tr: 'Yazar kasa' },
  topic: 'Payment',
  sectors: ['shopping', 'finance', 'food'],
  words: {
    en: ['till', 'checkout counter', 'cashier', 'point of sale'],
    tr: ['kasa', 'market kasası', 'ödeme noktası', 'kasiyer'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.4, 7.4],
          [18.6, 7.4],
          [20.6, 14.4],
          [3.4, 14.4],
        ],
        evenRadius(p, 1.4),
      ),
      path(rect(2, 14.4, 20, 7.6), evenRadius(p, 1.6)),
    ],
    solid: [path(rect(11.4, 2, 8.6, 3.6), evenRadius(p, 0.8))],
    lines: ['M15.7 5V7.6'],
    details: ['M10 18.2H14'],
    dots: p.simple
      ? null
      : [circle(8.6, 10.9, 0.9), circle(12, 10.9, 0.9), circle(15.4, 10.9, 0.9)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'register', 'cash till', 'cash drawer', 'ring up', 'pay at the till', 'checkout desk',
    'retail sales', 'open the register', 'end of day cash', 'shop counter', 'sales terminal',
    'cashier station', 'pos system', 'issue receipt', 'new sale', 'store checkout',
    'pay here counter', 'machine with drawer', 'supermarket till',
  ],
  tr: [
    'kasa makinesi', 'yazarkasa', 'satış noktası', 'kasaya gidin', 'kasada ödeyin', 'ödeme kasada',
    'hesap kesmek', 'fiş kesmek', 'satış yap', 'kasa açılışı', 'kasa kapanışı', 'gün sonu kasa',
    'ciro kasası', 'para çekmeceli makine', 'ekranlı tuşlu kasa', 'dükkân kasası', 'tezgâh',
    'vezne', 'kasa fişi', 'perakende satış', 'satış ekranı', 'hızlı satış', 'mağaza kasası',
    'kasiyer ekranı', 'ödeme bankosu', 'adisyon kesme',
  ],
};
