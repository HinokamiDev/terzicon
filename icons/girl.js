import { circle } from '#draw';

export const about = {
  name: { en: 'Girl', tr: 'Kız çocuk' },
  topic: 'Baby and kids',
  sectors: ['baby', 'fashion', 'education'],
  words: {
    en: ['little girl', 'female child', 'daughter'],
    tr: ['kız', 'kız çocuğu', 'kız evlat'],
  },
};

const FRINGE = 'M3.2 11C7.6 10.8 11 9 12 5.4C13 9 16.4 10.8 20.8 11';

/** The same face with hair parted in the middle and two bunches. */
export function draw() {
  const bunches = [circle(3.9, 5, 2.4), circle(20.1, 5, 2.4)];
  return {
    body: [circle(12, 13, 9)],
    dots: [circle(8.7, 13.4, 1.3), circle(15.3, 13.4, 1.3)],
    details: ['M9.2 16.6A4.6 4.6 0 0 0 14.8 16.6'],
    solid: [FRINGE + 'A9 9 0 0 0 3.2 11z', ...bunches],
    selected: { details: ['M9.2 16.6A4.6 4.6 0 0 0 14.8 16.6', FRINGE], solid: bunches },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'girl', 'little girl', 'young girl', 'female child', 'daughter', 'my daughter', 'granddaughter',
    'sister', 'girls section', 'girls clothing', 'schoolgirl', 'lass', 'gifts for girls',
    'girl face', 'girl with buns', 'pigtails', 'kid with long hair', 'little sister', 'niece',
    'baby girl', 'kid with two buns', 'girls shoes', 'kindergarten girl', 'little miss',
  ],
  tr: [
    'kız çocuk', 'kız', 'kız çocuğu', 'kızım', 'kızım için', 'kız evlat', 'kız torun', 'kız kardeş',
    'kız öğrenci', 'kız çocuk reyonu', 'kız çocuk giyim', 'kız çocuk yüzü', 'küçük hanım',
    'kız çocuğa hediye', 'topuzlu kız', 'örgülü saçlı çocuk', 'iki yandan toplanmış saç',
    'uzun saçlı çocuk yüzü', 'kız bebek', 'prenses kızım', 'abla', 'kız yurdu', 'iki topuzlu çocuk',
    'kız çocuk kıyafeti', 'tokalı çocuk', 'kız anaokulu öğrencisi', 'kız çocuk ayakkabısı',
  ],
};
