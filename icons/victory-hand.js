import { noRadius, path } from '#draw';

export const about = {
  name: { en: 'Victory hand', tr: 'Zafer işareti' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['peace sign', 'v sign', 'two fingers'],
    tr: ['barış işareti', 'iki parmak', 'v işareti'],
  },
};

/** Index and middle finger up; the thumb lies over the other two. */
export function draw(p) {
  const at = (x, y, radius) => [x, y, { radius }];
  return {
    body: [
      path(
        [
          at(4.1, 3, 2.7),
          at(9.3, 1.4, 2.7),
          at(12.3, 9.6, 0.4),
          at(15.3, 1.4, 2.7),
          at(20.5, 3, 2.7),
          at(17.4, 11.8, 1.4),
          at(18.8, 14.6, 2.4),
          at(17.4, 22, 4.4),
          at(4, 22, 5),
          at(3.4, 10.8, 2.3),
          at(7, 10.8, 0.4),
        ],
        noRadius(p),
      ),
    ],
    details: ['M18 12.6H11A2.2 2.2 0 0 0 10.4 16.9L14.4 18'],
  };
}

export const options = { maxWeight: 1.75 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'victory hand', 'victory sign', 'peace sign', 'v sign', 'peace', 'two fingers', 'peace out',
    'we won', 'scissors in rock paper scissors', 'hand with two fingers up', 'selfie pose',
    'victory', 'number two with fingers', 'bunny ears', 'churchill', 'hippie sign',
    'index and middle finger', 'scissors hand', 'love and peace', 'number two hand',
    'winning gesture', 'v with fingers', 'two fingers raised',
  ],
  tr: [
    'zafer işareti', 'zafer', 'barış işareti', 'barış', 'iki parmak', 'iki parmak havada',
    'v işareti', 'elle iki', 'kazandık', 'taş kağıt makas makas', 'selfie pozu',
    'tavşan kulağı yapmak', 'barış eli', 'iki parmağını kaldırmak', 'fotoğrafta iki parmak',
    'elle v yapmak', 'japon pozu', 'makas işareti', 'hippi selamı', 'churchill', 'sulh', 'başardık',
    'iki numara elle', 'elle v işareti', 'fotoğraf çekilirken yapılan', 'kazandık işareti',
    'barış simgesi el',
  ],
};
