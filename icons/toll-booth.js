import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Toll booth', tr: 'Gişe' },
  topic: 'Vehicles',
  sectors: ['automotive', 'travel', 'logistics'],
  words: {
    en: ['toll', 'toll gate', 'toll road', 'barrier'],
    tr: ['otoyol gişesi', 'ücretli geçiş', 'hgs', 'bariyer'],
  },
};

// The stripes of the barrier, one by one: what is between them is air.
const stripe = (from, to) => `M${from + 0.9} 9.8H${to + 0.9}L${to - 0.9} 14.2H${from - 0.9}z`;

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 6, 0],
          [11.4, 6, 0],
          [11.4, 22, 0],
          [2.6, 22, 0],
        ],
        p,
      ),
    ],
    solid: [
      path(
        [
          [2, 2],
          [12, 2],
          [12, 6, 0],
          [2, 6, 0],
        ],
        maxRadius(p, 1.4),
      ),
      'M11.4 9.8H14.6L12.8 14.2H11.4z',
      stripe(15.4, 18),
      'M20.7 9.8H22V14.2H18.9z',
    ],
    details: ['M2.6 13.6H11.4'],
  };
}
export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'highway toll', 'pay the toll', 'bridge toll', 'tolls included', 'turnpike', 'toll plaza',
    'boom gate', 'car park barrier', 'toll charges', 'motorway fee', 'electronic toll',
    'striped barrier', 'border gate', 'checkpoint',
  ],
  tr: [
    'hgs geçişi', 'köprü geçiş ücreti', 'otoban ücreti', 'otoyol ücreti', 'geçiş ücreti', 'ogs',
    'gişelerden geçmek', 'kollu bariyer', 'kaçak geçiş', 'otoyoldan geçtim', 'köprüden geçince',
    'otopark bariyeri', 'site girişi bariyeri', 'kontrol noktası', 'paralı yol',
  ],
};
