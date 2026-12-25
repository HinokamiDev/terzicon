import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Astronaut', tr: 'Astronot' },
  topic: 'School and science',
  sectors: ['books', 'education'],
  words: {
    en: ['cosmonaut', 'spaceman', 'space suit'],
    tr: ['kozmonot', 'uzay adamı', 'uzay giysisi'],
  },
};

/** Round helmet, wide visor and the control pack on the chest. */
export function draw(p) {
  return {
    body: [
      circle(12, 8.5, 6.5),
      path(
        [
          [2.6, 22, 0.5],
          [2.6, 14.4, { radius: 5.4 }],
          [21.4, 14.4, { radius: 5.4 }],
          [21.4, 22, 0.5],
        ],
        p,
      ),
    ],
    dots: [
      p.simple
        ? path(rect(9.2, 6.7, 5.6, 3.6), evenRadius(p, 1.8))
        : path(rect(8.3, 6.2, 7.4, 4.6), evenRadius(p, 2.3)),
      ...(p.simple
        ? []
        : [path(rect(7.8, 17.2, 4.4, 1.9), evenRadius(p, 0.9)), circle(15.2, 18.15, 1.05)]),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'astronaut', 'cosmonaut', 'spaceman', 'space suit', 'space mission', 'spacewalk',
    'space explorer', 'space', 'rocket crew', 'space crew', 'moon mission', 'space station',
    'helmet', 'space travel', 'zero gravity', 'moon landing', 'first person on the moon',
    'space agency', 'when i grow up', 'man in a white suit', 'floats in space', 'glass helmet',
    'neil armstrong', 'nasa', 'mars mission', 'dream job for kids', 'houston we have a problem',
    'major tom', 'taikonaut', 'orbit crew', 'space camp',
  ],
  tr: [
    'astronot', 'uzay adamı', 'kozmonot', 'uzay kıyafeti', 'uzay giysisi', 'kasklı uzaycı',
    'uzaya gitmek', 'uzay görevi', 'uzay yürüyüşü', 'uzay', 'keşif', 'ay yolculuğu',
    'uzay istasyonu', 'uzay başlığı', 'yerçekimsiz ortam', 'aya ayak basmak', 'uzay merakı',
    'büyüyünce astronot olacağım', 'uzay kampı', 'roketle giden adam', 'cam kasklı adam',
    'beyaz tulumlu uzaycı', 'uçan boşlukta yüzen', 'astronod', 'astronotluk', 'yuri gagarin',
    'alper gezeravcı', 'mars yolculuğu', 'çocukların hayalindeki meslek', 'uzay ekibi',
    'kask içinde yüz', 'fezacı', 'feza', 'uzay teması',
  ],
};
