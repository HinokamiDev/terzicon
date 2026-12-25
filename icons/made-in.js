import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Made in', tr: 'Üretim yeri' },
  topic: 'Cart and product',
  sectors: ['shopping'],
  words: {
    en: ['country of origin', 'factory', 'manufacturer'],
    tr: ['fabrika', 'menşei', 'üretildiği ülke'],
  },
};

/** Factory with a sawtooth roof and a chimney. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 22],
          [2, 11, 0.4],
          [7.6, 7.6, 0.4],
          [7.6, 11, 0],
          [13.2, 7.6, 0.4],
          [13.2, 11, 0],
          [15.6, 11, 0],
          [16.2, 2, 0.5],
          [20.6, 2, 0.5],
          [22, 13, 0.2],
          [22, 22],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    dots: p.simple
      ? [path(rect(9.6, 15.4, 4.8, 3), evenRadius(p, 0.5))]
      : [6.4, 10.6, 14.8].map((x) => path(rect(x - 0.2, 15.2, 2.8, 2.8), evenRadius(p, 0.5))),
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'made in', 'factory', 'country of origin', 'origin', 'manufacturing', 'where it is made',
    'production site', 'manufacturer', 'industry', 'plant', 'locally made', 'industrial building',
    'where does it come from', 'who made this', 'is it imported', 'home grown product',
    'smokestack building', 'works', 'mill', 'made locally', 'assembled in', 'country it was made',
    'building with chimneys', 'domestic product',
  ],
  tr: [
    'üretim yeri', 'fabrika', 'menşei', 'üretildiği ülke', 'yerli üretim', 'nerede üretildi',
    'imalat', 'imalathane', 'bacalı bina', 'sanayi', 'üretici', 'tesis', 'üretim tesisi',
    'hangi ülke malı', 'endüstri', 'yerli malı mı', 'çin malı mı', 'hangi memleketten',
    'kim yapmış bunu', 'nereden geliyor bu ürün', 'made in turkey', 'türkiyede yapıldı', 'işlik',
    'dumanlı baca', 'atölye', 'nerede yapılıyor', 'üretim bandı', 'sanayi bölgesi', 'menşe ülkesi',
    'ithal mi', 'testere çatılı bina',
  ],
};
