import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Mushroom', tr: 'Mantar' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['fungi', 'toadstool'], tr: ['kültür mantarı', 'orman mantarı'] },
};

export function draw(p) {
  return {
    body: [
      'M2 11.6A10 9.6 0 0 1 22 11.6C22 13.2 21.2 14 19.8 14H4.2C2.8 14 2 13.2 2 11.6z',
      path(
        [
          [8.4, 14, 0],
          [15.6, 14, 0],
          [16.4, 22],
          [7.6, 22],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    dots: [circle(8, 8.8, 1.4), circle(14.6, 7.4, 1.6)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mushroom', 'toadstool', 'fungus', 'fungi', 'champignon', 'shroom', 'forest',
    'poisonous mushroom', 'foraging', 'vegetable', 'fairytale', 'red cap mushroom', 'truffle',
    'portobello', 'shiitake', 'oyster mushroom', 'super mario power up', 'smurf house',
    'grows after rain', 'little umbrella plant', 'vegan meat alternative', 'is it edible',
    'mushroom risotto', 'white spots on red',
  ],
  tr: [
    'mantar', 'kırmızı mantar', 'benekli mantar', 'kültür mantarı', 'şapkalı mantar', 'orman',
    'masal', 'zehirli mantar', 'sebze', 'mantar yemeği', 'doğa', 'mantar toplama', 'ormanda mantar',
    'sporlu canlı', 'kanlıca', 'istiridye mantarı', 'kestane mantarı', 'porçini', 'trüf',
    'şemsiye gibi bitki', 'yağmurdan sonra çıkan', 'şirinler evi', 'mantardan zehirlendim',
    'süper mario', 'mantarlı pizza', 'mantar sote', 'kompost mantar yetiştirme', 'dolman mantarı',
    'göbelek', 'vegan et yerine',
  ],
};
