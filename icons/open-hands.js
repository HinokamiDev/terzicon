import { mirrorPath, noRadius, path, rotatePoints } from '#draw';

export const about = {
  name: { en: 'Open hands', tr: 'Açık eller' },
  topic: 'Contact',
  sectors: ['health'],
  words: {
    en: ['open palms', 'both hands', 'hands up'],
    tr: ['açık avuçlar', 'iki el', 'iki açık el'],
  },
};

/** Two palms side by side, thumbs toward each other. */
export function draw(p) {
  const at = (x, y, radius) => [x, y, { radius }];
  // Small drawings have flatter fingertips and a thumb that leans out, so that no nick closes up.
  const tip = p.simple ? 0.6 : 0.9;
  const s = p.simple ? 0.94 : 1;
  const thumb = p.simple
    ? [at(6.8, 10.6, 0.5), at(8.7, 8.5, 0.9), at(10.1, 9.9, 0.9)]
    : [at(7, 10.4, 1.2), at(7.9, 7.6, 1.1), at(9.9, 8.4, 1.1)];
  const hand = [
    at(0, 3.6, tip),
    at(1.8 * s, 3.6, tip),
    at(1.85 * s, 5, 0.2),
    at(1.9 * s, 1.2, tip),
    at(3.7 * s, 1.2, tip),
    at(3.75 * s, 2.5, 0.2),
    at(3.8 * s, 0, tip),
    at(5.6 * s, 0, tip),
    at(5.65 * s, 2.7, 0.2),
    at(5.7 * s, 1.4, tip),
    at(7.5 * s, 1.4, tip),
    ...thumb,
    at(7.2, 18.8, 3.4),
    at(1.4, 18.8, 3.6),
  ].map(([x, y, c]) => [x + (p.simple ? 1.7 : 2.1), y + 2.9, c]);
  const left = path(rotatePoints(hand, -7, 6, 14), noRadius(p));
  return { body: [left, mirrorPath(left)] };
}

export const options = { maxWeight: 1.7 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'open hands', 'open palms', 'both hands', 'two hands', 'hands up', 'jazz hands',
    'show your hands', 'embrace', 'hug', 'with open arms', 'nothing to hide', 'openness', 'palms',
    'hands off', 'ten fingers', 'offer something', 'welcome gesture', 'open arms', 'giving',
    'helping hands', 'empty hands', 'palms up', 'muslim dua hands',
  ],
  tr: [
    'açık eller', 'iki açık el', 'iki el', 'açık avuçlar', 'avuç içi', 'eller havada',
    'eller yukarı', 'kucaklama', 'sarılalım', 'kollarım açık', 'saklayacak bir şeyim yok',
    'açık yüreklilik', 'içtenlik', 'elini göster', 'iki elle', 'elleri açmak',
    'sarılmak ister gibi', 'kucak açmak', 'amin demek', 'dua etmek', 'avuç içi yukarıda',
    'bir şey sunmak', 'hoş geldiniz', 'destek olmak', 'yardım eli', 'elimde bir şey yok',
    'avuçlarını uzatmak', 'bağış istemek', 'kollarını açan',
  ],
};
