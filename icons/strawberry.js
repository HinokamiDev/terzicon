import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Strawberry', tr: 'Çilek' },
  topic: 'Food and drink',
  sectors: ['cosmetics', 'food'],
  words: {
    en: ['berry', 'red fruit', 'strawberry flavour'],
    tr: ['kırmızı meyve', 'orman meyvesi', 'çilekli'],
  },
};

export function draw(p) {
  return {
    body: ['M12 6.8C15.2 5 21 5.8 21 10.6C21 15.6 15 22 12 22S3 15.6 3 10.6C3 5.8 8.8 5 12 6.8z'],
    dots: (p.simple
      ? [
          [8.4, 12],
          [15.6, 12],
          [12, 16],
        ]
      : [
          [8, 11.6],
          [12, 11.6],
          [16, 11.6],
          [10, 15.6],
          [14, 15.6],
        ]
    ).map(([x, y]) => circle(x, y, p.simple ? 1.1 : 0.95)),
    solid: [
      path(
        [
          [12, 8.2],
          [7.8, 7.2],
          [6.4, 2.8],
          [10.2, 4],
          [12, 1.6],
          [13.8, 4],
          [17.6, 2.8],
          [16.2, 7.2],
        ],
        evenRadius(p, 0.5),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'strawberry ice cream', 'dipped in chocolate', 'strawberries and cream', 'strawberry milkshake',
    'pick your own', 'red with tiny seeds', 'top of the cake', 'strawberry scent',
    'valentines fruit', 'green leafy top', 'fruit punch', 'sweet red fruit', 'strawberry',
    'strawberries', 'berry', 'strawberry jam', 'soft fruit', 'fresh strawberry',
    'strawberry flavour', 'red berry', 'strawberry field', 'strawberry cake', 'summer berry',
    'seeds on skin',
  ],
  tr: [
    'üstü çekirdekli meyve', 'çikolataya batırılan', 'çilekli dondurma', 'çilekli süt',
    'pastanın üstündeki', 'yazın çıkan', 'yeşil saplı kırmızı', 'romantik meyve', 'kasa çilek',
    'çilek kokusu', 'çilekli sakız', 'sevgililer günü meyvesi', 'minik kırmızı', 'çilek topla',
    'çilek', 'çilekli', 'kırmızı benekli meyve', 'çilek reçeli', 'yumuşak meyve', 'taze çilek',
    'çilek mevsimi', 'çilekli pasta', 'orman meyvesi', 'dağ çileği', 'çilek tarlası',
    'çilek aroması', 'manav çilek', 'tatlı kırmızı meyve',
  ],
};
