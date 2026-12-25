import { around, maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Car crash', tr: 'Kaza' },
  topic: 'Vehicles',
  sectors: ['automotive', 'finance'],
  words: {
    en: ['accident', 'collision', 'car accident'],
    tr: ['trafik kazası', 'çarpışma', 'kaza yaptım', 'hasar'],
  },
};

const burst = (x, y, r) =>
  `M${around(16, (a) => a)
    .map((a, i) => {
      const reach = i % 2 ? r * 0.5 : r;
      return `${round(x + reach * Math.cos(a))} ${round(y + reach * Math.sin(a))}`;
    })
    .join('L')}z`;

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.4, 6.4],
          [14.6, 6.4],
          [17.4, 12.2, 0.2],
          [19.2, 14, 0.5],
          [19.2, 19.6, 0.5],
          [2, 19.6, 0.5],
          [2, 14, 0.5],
          [4.2, 12.2, 0.2],
        ],
        p,
      ),
    ],
    details: ['M4.4 12.6H17M6 16.2H7.8M13.4 16.2H15.2'],
    solid: [
      path(rect(3, 18.6, 4, 3.4), maxRadius(p, 1)),
      path(rect(14.2, 18.6, 4, 3.4), maxRadius(p, 1)),
      burst(17.4, 6.4, 4.8),
    ],
    gap: [burst(17.4, 6.4, 7)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'i crashed the car', 'what if i have an accident', 'fender bender', 'someone hit me',
    'damage report', 'report an accident', 'car damage', 'hit from behind', 'bumper is broken',
    'insurance claim', 'crash test', 'wrecked car',
  ],
  tr: [
    'kaza olursa', 'arabayı çarptım', 'bana çarptılar', 'kaza tutanağı', 'kaza bildir',
    'hasarlı araç', 'tampon kırıldı', 'arkadan vurdular', 'kazaya karıştım', 'sigortaya haber ver',
    'çarpma', 'kaza anında ne yapmalı', 'hasar kaydı', 'pert araç',
  ],
};
