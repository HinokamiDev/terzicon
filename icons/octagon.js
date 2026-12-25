import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Octagon', tr: 'Sekizgen' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['eight sided shape', 'regular octagon', 'stop sign shape'],
    tr: ['sekiz kenarlı şekil', 'düzgün sekizgen', 'dur levhası şekli'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 2.3],
          [16, 2.3],
          [21.7, 8],
          [21.7, 16],
          [16, 21.7],
          [8, 21.7],
          [2.3, 16],
          [2.3, 8],
        ],
        evenRadius(p, 1.6),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'octagon shape', 'octagon outline', 'shape with eight sides', 'eight corners', 'octagonal',
    'draw an octagon', '8 sided polygon', 'geometry octagon', 'empty stop sign', 'blank road sign',
    'eight angles', 'square with cut corners', 'polygon with 8 sides', 'eight equal sides',
    'like a stop sign', 'traffic sign shape', 'mma', 'between square and circle',
    'two more than a hexagon', '135 degree angles', 'gazebo shape', 'octagonal tile',
    'umbrella from above', 'shape after heptagon', 'cage fight', 'polygon eight',
  ],
  tr: [
    'sekizgen şekli', 'sekizgen çiz', 'sekiz kenarlı', 'sekiz köşeli', 'sekiz köşe',
    'boş dur tabelası', 'stop levhası biçimi', 'köşeleri kesik kare', '8 kenarlı', '8 köşeli şekil',
    'geometri sekizgeni', 'sekizgen çerçeve', 'içi boş sekizgen', 'dövüş ringi şekli',
    'çokgen sekiz kenar', 'sekizgen masa', 'kırmızı durma levhası gibi', 'trafik levhası şekli',
    'selçuklu kümbeti gibi', 'sekiz tarafı var', 'müsemmen', 'oktagon', 'sekiz köşe kasket',
    'kafes dövüşü', 'şemsiye şekli', '135 derece açı', 'altıgenden iki fazla', 'kümbet planı',
    'sekiz eşit kenar', 'sekizgen ayna',
  ],
};
