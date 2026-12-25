import { drop, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Paint bucket', tr: 'Boya kovası' },
  topic: 'Software and work',
  sectors: ['home', 'software'],
  words: {
    en: ['fill colour', 'fill tool', 'bucket'],
    tr: ['rengi doldur', 'zemin rengi', 'kova', 'doldurma aracı'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3, 8.4],
          [18, 8.4],
          [16.6, 22],
          [4.4, 22],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    lines: ['M4 8.4A6.6 6.6 0 0 1 17 8.4'],
    details: p.simple ? ['M3.6 12.6H17.4'] : ['M3.4 12H7V15.4A1.6 1.6 0 0 0 10.2 15.4V12H17.6'],
    solid: [drop(20.4, 11.4, 0.94)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bucket', 'pail', 'water bucket', 'cleaning bucket', 'paint bucket', 'fill tool', 'container',
    'mop bucket', 'sand pail', 'storage bucket', 'bucket with handle', 'fill with color',
    'pour paint', 'tipping can of paint', 'paint drip', 'paint can', 'background color',
    'fill the shape', 'flood fill', 'one click coloring', 'highlight cell color', 'paint supplies',
    'recolor', 'fill bucket',
  ],
  tr: [
    'kova', 'bakraç', 'su kovası', 'temizlik kovası', 'plastik kova', 'kulplu kap', 'su taşımak',
    'boya kovası', 'deniz kovası', 'paspas kovası', 'kum kovası', 'depolama alanı kovası',
    'doldurma aracı', 'fıçı benzeri kap', 'tek tıkla boya', 'içini boya', 'boşluğu renkle doldur',
    'rengi dök', 'dökülen boya', 'damlayan boya', 'boya tenekesi', 'arka planı boya', 'şekli boya',
    'hücreyi renklendir', 'paint programındaki kova', 'dolgu rengi', 'dolgu aracı', 'boyacı kovası',
    'zemini boya',
  ],
};
