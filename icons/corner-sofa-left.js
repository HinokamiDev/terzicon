import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Corner sofa, left', tr: 'Köşe kanepe, sol' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['left corner sofa', 'l shaped sofa', 'sectional', 'chaise left'],
    tr: ['sol köşe', 'köşe koltuk', 'köşe takımı yönü', 'l koltuk'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3],
          [22, 3],
          [22, 12],
          [11, 12, 0.4],
          [11, 21],
          [2, 21],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: [
      line(
        [
          [5.8, 21],
          [5.8, 6.8],
          [22, 6.8],
        ],
        evenRadius(p, 0.8),
      ),
      ...(p.simple ? [] : ['M15.8 6.8V12', 'M5.8 13.6H11']),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'left hand corner sofa', 'left facing sectional', 'corner on the left', 'left chaise lounge',
    'chaise on the left side', 'left arm facing', 'lhf corner', 'laf sectional', 'l sofa left',
    'sofa extends to the left', 'left return sofa', 'left side chaise', 'pick left orientation',
    'left corner unit', 'left handed couch layout', 'couch turns left', 'left corner suite',
    'footrest side left', 'left module',
  ],
  tr: [
    'sol köşe kanepe', 'sol köşe takımı', 'köşesi solda koltuk', 'uzantısı solda kanepe',
    'sol kollu köşe', 'sola dönen koltuk', 'sola bakan köşe', 'uzanma kısmı solda',
    'şezlongu solda', 'sol şezlonglu kanepe', 'karşıdan bakınca köşe solda', 'salonun sol köşesine',
    'sol modül', 'l kanepe sol', 'sol yön köşe seç', 'sol tarafı uzun koltuk',
    'ayak uzatma yeri solda', 'sola monte köşe', 'sol dönüşlü takım', 'sol köşeli oturma grubu',
    'sol chaise', 'köşe yönü sol', 'duvar solda koltuk', 'sol l tipi', 'ters l koltuk solda',
  ],
};
