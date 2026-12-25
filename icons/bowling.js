import { circle } from '#draw';

export const about = {
  name: { en: 'Bowling', tr: 'Bovling' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['bowling pin', 'bowling alley', 'strike'],
    tr: ['labut', 'lobut', 'bowling salonu'],
  },
};

export function draw() {
  return {
    body: [
      'M7.4 2A3.2 3.2 0 0 1 10.6 5.2C10.6 7.8 9.4 8.6 10.2 10.8C11.2 13.4 11.6 15 11.6 17.2C11.6 19.4 11 22 10.2 22H4.6C3.8 22 3.2 19.4 3.2 17.2C3.2 15 3.6 13.4 4.6 10.8C5.4 8.6 4.2 7.8 4.2 5.2A3.2 3.2 0 0 1 7.4 2z',
      circle(17.4, 17.4, 4.6),
    ],
    details: ['M4.8 8.6H10'],
    dots: [circle(16.4, 16, 0.9), circle(18.6, 16.6, 0.9)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bowling ball', 'bowling pins', 'skittles', 'strike', 'ten pin', 'bowling alley', 'pins',
    'bowl a game', 'tenpin bowling', 'knock down pins', 'ball with holes', 'roll a heavy ball',
    'knock them all down', 'ball with three holes', 'white bottles with red stripes', 'gutter ball',
    'spare', 'kegel', 'bowling shoes', 'reserve a lane', 'team night out', 'family fun center',
  ],
  tr: [
    'bovling', 'bovling topu', 'bovling lobutu', 'lobut', 'lobut devirme', 'bowling',
    'strike yapmak', 'bovling salonu', 'delikli top', 'devirmece oyunu', 'eğlence merkezi',
    'bovling oynayalım', 'on lobut', 'top ve lobut', 'arkadaşlarla oyun', 'ağır topu yuvarlamak',
    'topla şişe devirmek', 'üç delikli ağır top', 'beyaz uzun şişeler', 'kırmızı çizgili şişe',
    'boling', 'bovling ayakkabısı', 'kulvar', 'dokuz kuka', 'kuka', 'avm eğlencesi',
    'şirket etkinliği', 'kulvar kirala', 'doğum günü eğlencesi', 'parmak geçirilen top',
  ],
};
