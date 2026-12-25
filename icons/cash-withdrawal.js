import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Cash withdrawal', tr: 'Para çek' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['atm', 'cash machine', 'withdraw cash', 'cashpoint'],
    tr: ['bankamatik', 'nakit çek'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 2.6],
          [22, 2.6],
          [22, 11],
          [2, 11],
        ],
        evenRadius(p, 1.8),
      ),
      path(
        [
          [6, 11, 0],
          [18, 11, 0],
          [18, 21.6],
          [6, 21.6],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M5.8 7H18.2'],
    dots: [circle(12, 16.2, 2)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'withdraw money', 'cash withdrawal', 'nearest atm', 'find a cash machine', 'get cash',
    'money coming out of slot', 'bank machine', 'hole in the wall', 'cardless withdrawal',
    'withdrawal limit', 'cash advance', 'take out money', 'deposit cash', 'cash deposit machine',
    'atm locator', 'i need cash', 'note dispenser', 'qr withdrawal', 'machine with banknote',
  ],
  tr: [
    'bankamatikten para çek', 'para çekme', 'nakit çekim', 'karttan nakit',
    'bankamatikten para almak', 'en yakın atm', 'en yakın bankamatik', 'para nereden çekerim',
    'makineden para alma', 'paramatik', 'yuvadan çıkan banknot', 'makineden çıkan para',
    'kartsız para çek', 'kareko ile para çek', 'para çekme limiti', 'nakit avans',
    'hesaptan nakit al', 'cebimde para kalmadı', 'bankamatiğe git', 'şubesiz para çekme',
    'atm bul', 'atm nerede', 'bankamatik işlemleri', 'nakde çevir hesabı',
    'atmden yatır',
  ],
};
