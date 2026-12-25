import { circle, ground, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Automatic transmission', tr: 'Otomatik vites' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['automatic', 'automatic gearbox', 'auto', 'gear lever'],
    tr: ['otomatik', 'otomatik şanzıman', 'vites topuzu', 'vites kolu'],
  },
};

// A lever with a button on its grip. The marks beside it lie on one line, where the manual one has an H.
export function draw(p) {
  return {
    body: [
      path(
        [
          [3.4, 2, { radius: 3 }],
          [11.4, 2, { radius: 3 }],
          [10.4, 9.6, 1],
          [4.4, 9.6, 1],
        ],
        p,
      ),
    ],
    lines: ['M7.4 9.6V17', ground(p, 2, 13)],
    solid: [
      ...[3.8, 9.2, 14.6].map((y) => circle(18.6, y, 1.5)),
      path(
        [
          [4.6, 16.4],
          [10.2, 16.4],
          [12, 21, 0],
          [2.8, 21, 0],
        ],
        maxRadius(p, 1),
      ),
    ],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'automatic car', 'no clutch', 'drives itself through the gears', 'cvt', 'dual clutch',
    'gear selector', 'park reverse neutral drive', 'shifter', 'gear stick', 'only two pedals',
    'auto cars only', 'easy to drive', 'automatic rental', 'p r n d',
  ],
  tr: [
    'otomatik araba', 'debriyajsız', 'düz vites kullanamıyorum', 'vites değiştirmeden', 'triptonik',
    'otomatik vitesli araç', 'otomatik araç kirala', 'yarı otomatik', 'çift kavrama', 'iki pedallı',
    'otomatik ehliyetim var', 'vites seçici', 'otomatik olsun', 'trafikte rahat',
  ],
};
