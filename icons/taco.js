import { circle, rotatePath, movePath } from '#draw';

export const about = {
  name: { en: 'Taco', tr: 'Taco' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['tortilla', 'mexican food', 'taco shell'],
    tr: ['tako', 'meksika yemeği', 'tortilla'],
  },
};

export function draw() {
  const tilt = (d) => movePath(rotatePath(d, -18), 0.4, 0.3, 0.92);
  return {
    body: [
      tilt(
        'M2 19.6C2 13.2 6.4 8.6 12 8.6C17.6 8.6 22 13.2 22 19.6C22 20.8 21.4 21.4 20.2 21.4L3.8 21.4C2.6 21.4 2 20.8 2 19.6z',
      ),
    ],
    solid: [
      tilt(
        'M2.2 12.4A2.4 2.4 0 0 1 4 8.2A2.8 2.8 0 0 1 8.2 4.8A3 3 0 0 1 13.6 4A2.9 2.9 0 0 1 18.4 6.4A2.4 2.4 0 0 1 21.8 12.4C19.6 8.8 16.2 6.8 12 6.8C7.8 6.8 4.4 8.8 2.2 12.4z',
      ),
    ],
    dots: [circle(8, 16.6, 1.1), circle(11.8, 13, 1.1), circle(15.6, 15.4, 1.1)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tacos', 'mexican food', 'tortilla', 'street food', 'taco shell', 'mexican cuisine', 'taqueria',
    'filled tortilla', 'taco tuesday', 'burrito', 'salsa', 'guacamole', 'nachos', 'crunchy shell',
    'tex mex', 'beef taco', 'fish taco', 'craving something spicy', 'folded shell with meat',
    'u shaped crunchy thing', 'eat with your hands', 'fajita', 'quesadilla', 'carnitas',
    'taco truck', 'jalapeno', 'order mexican', 'pico de gallo',
  ],
  tr: [
    'tako', 'taco', 'meksika yemeği', 'katlanmış ekmek', 'sert lavaş içinde', 'sokak lezzeti',
    'fast food', 'meksika mutfağı', 'içi dolu yarım daire', 'kıymalı tako', 'atıştırmalık',
    'yabancı mutfak', 'meksika restoranı', 'burrito', 'tortilla ekmeği', 'acı soslu',
    'mısır ekmeği kabuk', 'tavuklu tako', 'nachos', 'acılı bir şey yiyeyim',
    'elle yenen meksika şeyi', 'u şeklinde çıtır hamur', 'içine kıyma marul koyulan',
    'dürüme benzeyen', 'takko', 'kesadilya', 'meksika fasulyesi', 'salı menüsü', 'food truck',
    'lahmacun gibi katlanan',
  ],
};
