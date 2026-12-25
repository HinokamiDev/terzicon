import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Dice', tr: 'Zar' },
  topic: 'Games and culture',
  sectors: ['baby', 'books'],
  words: {
    en: ['board game', 'random', 'chance', 'game'],
    tr: ['kutu oyunu', 'şans oyunu', 'rastgele seç', 'masa oyunu'],
  },
  aliases: { sfSymbols: ['die.face.5', 'dice'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.6, 2.6, 18.8, 18.8), evenRadius(p, 3.4))],
    dots: (p.simple
      ? [
          [8, 8],
          [16, 16],
          [12, 12],
        ]
      : [
          [8, 8],
          [16, 8],
          [12, 12],
          [8, 16],
          [16, 16],
        ]
    ).map(([x, y]) => circle(x, y, p.simple ? 1.7 : 1.5)),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pick for me', 'cant decide', 'surprise me', 'white cube with dots', 'six sided', 'game night',
    'backgammon', 'feeling lucky', 'family games', 'random pick', 'throw dice', 'tabletop games',
    'dice', 'die', 'roll', 'random', 'game', 'board game', 'luck', 'chance', 'gambling', 'shuffle',
    'roll the dice', 'probability', 'game die', 'roll dice', 'randomize', 'cube', 'try your luck',
  ],
  tr: [
    'bana rastgele bir şey seç', 'karar veremedim sen seç', 'şansıma ne çıkarsa',
    'beyaz küp noktalı', 'altı yüzlü', 'pul ve zar', 'evde oynayacak oyun',
    'arkadaşlarla oyun gecesi', 'talih', 'düşeş', 'sürpriz ürün', 'şans eseri', 'aile oyunları',
    'kızma birader', 'zar', 'zar at', 'şans', 'rastgele', 'oyun', 'tavla zarı', 'noktalı küp',
    'kumar', 'kutu oyunu', 'şansını dene', 'karıştır', 'rastgele seç', 'olasılık', 'şans oyunu',
    'oyun zarı', 'kura', 'zar salla', 'eğlence', 'masa oyunu', 'karışık getir',
  ],
};
