import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Card terminal', tr: 'POS cihazı' },
  topic: 'Payment',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['pos', 'card reader', 'payment terminal', 'pay at counter'],
    tr: ['kart okuyucu', 'kasada kart', 'mobil pos', 'ödeme cihazı'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4.6, 2, 14.8, 16.8), evenRadius(p, 2.2))],
    details: ['M4.6 7.8H19.4'],
    dots: (p.simple ? [9.4, 14.6] : [8.4, 12, 15.6]).flatMap((x) =>
      [11.4, 15].map((y) => circle(x, y, 1)),
    ),
    solid: [
      path(
        [
          [7.4, 19.8, 0.2],
          [16.6, 19.8, 0.2],
          [16.6, 22.2],
          [7.4, 22.2],
        ].map(([x, y, o]) => [x, Math.min(y, 22), o]),
        evenRadius(p, 0.6),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'card machine', 'credit card machine', 'pdq', 'swipe card', 'tap to pay reader',
    'handheld terminal', 'do you take cards', 'keypad with slip', 'chip and pin',
    'card payments accepted', 'contactless terminal', 'pay by card in store', 'eftpos',
    'collect card payment', 'receipt printing device', 'mobile card reader', 'insert card here',
    'merchant terminal', 'card swiper',
  ],
  tr: [
    'pos makinesi', 'kredi kartı makinesi', 'kart çekme cihazı', 'karttan çekim',
    'kartla ödeyebilir miyim', 'kart geçiyor mu', 'kartı okut', 'temassız ödeme cihazı',
    'şifre tuşlu küçük makine', 'fiş çıkaran el cihazı', 'tuşlu el terminali',
    'kapıda kartla ödeme', 'masaya pos getirin', 'taksitli çekim', 'pos başvurusu', 'fiziki pos',
    'kartlı tahsilat', 'tahsilat cihazı', 'slip çıkaran makine', 'kart makinesi',
    'yaklaştır öde cihazı', 'restoranda hesap makinesi getirin kart', 'esnaf posu',
    'kart kabul ediyoruz', 'cihazdan çekim', 'mağazada kartla ödeme',
  ],
};
