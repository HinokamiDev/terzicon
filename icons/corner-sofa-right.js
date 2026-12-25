import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Corner sofa, right', tr: 'Köşe kanepe, sağ' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['right corner sofa', 'l shaped sofa', 'sectional', 'chaise right'],
    tr: ['sağ köşe', 'köşe koltuk', 'köşe takımı yönü', 'l koltuk'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3],
          [22, 3],
          [22, 21],
          [13, 21],
          [13, 12, 0.4],
          [2, 12],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: [
      line(
        [
          [2, 6.8],
          [18.2, 6.8],
          [18.2, 21],
        ],
        evenRadius(p, 0.8),
      ),
      ...(p.simple ? [] : ['M8.2 6.8V12', 'M13 13.6H18.2']),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'right hand corner sofa', 'right facing sectional', 'corner on the right',
    'right chaise lounge', 'chaise on the right side', 'right arm facing', 'rhf corner',
    'raf sectional', 'l sofa right', 'sofa extends to the right', 'right return sofa',
    'right side chaise', 'pick right orientation', 'right corner unit', 'right handed couch layout',
    'couch turns right', 'right corner suite', 'footrest side right', 'right module',
  ],
  tr: [
    'sağ köşe kanepe', 'sağ köşe takımı', 'köşesi sağda koltuk', 'uzantısı sağda kanepe',
    'sağ kollu köşe', 'sağa dönen koltuk', 'sağa bakan köşe', 'uzanma kısmı sağda',
    'şezlongu sağda', 'sağ şezlonglu kanepe', 'karşıdan bakınca köşe sağda', 'salonun sağ köşesine',
    'sağ modül', 'l kanepe sağ', 'sağ yön köşe seç', 'sağ tarafı uzun koltuk',
    'ayak uzatma yeri sağda', 'sağa monte köşe', 'sağ dönüşlü takım', 'sağ köşeli oturma grubu',
    'sağ chaise', 'köşe yönü sağ', 'duvar sağda koltuk', 'sağ l tipi', 'ters l koltuk sağda',
  ],
};
