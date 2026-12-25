import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Spray', tr: 'Sprey' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'home'],
  words: {
    en: ['deodorant', 'hair spray', 'air freshener', 'mist'],
    tr: ['saç spreyi', 'oda spreyi', 'püskürt'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 10.6, 1.4],
          [13.4, 10.6, 1.4],
          [13.4, 22],
          [2.6, 22],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    solid: [
      path(rect(5, 5, 6, 4.4), evenRadius(p, 1)),
      circle(15.4, 6.6, 1.15),
      circle(18.8, 4.4, 1.15),
      circle(18.8, 8.8, 1.15),
    ],
    details: ['M2.6 15H13.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spray bottle', 'aerosol can', 'body spray', 'squirt', 'spritz', 'atomiser', 'spray it on',
    'push the nozzle', 'stop sweating smell', 'disinfectant spray', 'spray paint', 'bug spray',
    'dry shampoo', 'can that mists', 'cleaning spray', 'trigger bottle', 'deo', 'odour remover',
    'nozzle can',
  ],
  tr: [
    'sprey şişesi', 'fıs fıs', 'sıkınca püskürten şişe', 'antiperspirant', 'koltuk altı kokusu',
    'ter kokusu önleyici', 'aerosol', 'basmalı teneke kutu', 'püskürtmeli ürün', 'fısfıs şişe',
    'dezenfektan sprey', 'sinek ilacı sıkmak', 'boya spreyi', 'buhar gibi sıkılan', 'tetikli şişe',
    'sık geç', 'terlemeye karşı', 'vücut spreyi', 'kokuyu gidersin', 'saçı sabitlemek',
    'deniz tuzu spreyi', 'nem püskürtücü', 'köpük kutusu basınçlı', 'temizlik spreyi',
    'burun spreyi', 'üstüne sıkmak',
  ],
};
