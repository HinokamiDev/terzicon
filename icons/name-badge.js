import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Name badge', tr: 'Yaka kartı' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['staff card', 'visitor pass', 'access card', 'lanyard'],
    tr: ['personel kartı', 'ziyaretçi kartı', 'giriş kartı', 'isimlik'],
  },
  aliases: { sfSymbols: ['person.crop.rectangle'] },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 6.4, 17.2, 15.6), evenRadius(p, 2.6))],
    // The strap runs over the edge of the card.
    solid: [path(rect(9.8, 2, 4.4, 6.8, 0.6), evenRadius(p, 1.2))],
    dots: [
      circle(12, 13, 2),
      path(
        [
          [7.8, 19.2, 0.3],
          [7.8, 16, { radius: 2.4 }],
          [16.2, 16, { radius: 2.4 }],
          [16.2, 19.2, 0.3],
        ],
        evenRadius(p, 1),
      ),
    ],
    gap: [
      rect(8.4, 0, 7.2, 10.2)
        .map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`)
        .join('') + 'z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'name badge', 'name tag', 'id badge', 'lanyard card', 'staff badge', 'visitor badge',
    'hello my name is', 'attendee badge', 'nametag', 'badge', 'conference badge', 'employee name',
    'name sticker', 'forgot my badge', 'who are you again', 'worn on the chest', 'press pass',
    'event accreditation', 'cashier name', 'lanyard tag', 'delegate card', 'guest badge',
    'print badges', 'magnetic name tag', 'intern badge',
  ],
  tr: [
    'yaka kartı', 'isimlik', 'isim etiketi', 'ad rozeti', 'yaka isimliği', 'personel kartı',
    'görevli kartı', 'etkinlik kartı', 'adım yazılı rozet', 'katılımcı kartı', 'adın ne',
    'tanıtım kartı', 'lale biçimli isimlik', 'konferans yaka kartı', 'ad soyad',
    'adını hatırlayamadım', 'yakaya takılan isim', 'boyna asılan kart', 'hoş geldiniz ben',
    'kasiyerin göğsündeki isim', 'fuar giriş kartı', 'kartımı evde unuttum', 'yaka iğnesi isim',
    'stajyer kartı', 'güvenlikte verilen kart', 'akreditasyon kartı', 'delege kartı',
    'kordonlu kart', 'misafir kartı', 'kart bastırma', 'mıknatıslı isimlik',
  ],
};
