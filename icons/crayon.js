import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Crayon', tr: 'Pastel boya' },
  topic: 'School and science',
  sectors: ['education', 'baby'],
  words: {
    en: ['wax crayon', 'coloring crayon', 'color stick'],
    tr: ['mum boya', 'mum pastel', 'boya kalemi'],
  },
};

const WAVE =
  'M6 17.5C7 16 8.4 16 9.4 17.1C10.6 18.6 11.6 18.6 12.8 17.1C14 15.8 15.4 16.2 16.2 17.2C16.8 18 17.4 18.2 18 17.6';

/** Three crayons looking out of their box. */
export function draw(p) {
  const crayon = (x, top) =>
    path(
      [
        [x - 1, top, 0.5],
        [x + 1, top, 0.5],
        [x + 2.1, top + 3.6, 0],
        [x + 2.1, 11.4, 0],
        [x - 2.1, 11.4, 0],
        [x - 2.1, top + 3.6, 0],
      ],
      evenRadius(p, 1),
    );
  return {
    solid: [crayon(5.8, 4.2), crayon(12, 1.8), crayon(18.2, 4.2)],
    body: [
      path(
        [
          [2.2, 13, 0.4],
          [21.8, 13, 0.4],
          [21.8, 22],
          [2.2, 22],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    fineLines: p.simple ? null : [WAVE],
    selected: { fineLines: null, details: p.simple ? null : [WAVE] },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crayon', 'pastel', 'coloring', 'kids art', 'kindergarten', 'school supply', 'coloring book',
    'doodle', 'art supply', 'color it in', 'kids drawing', 'color inside the lines',
    'preschool activity', 'box of crayons', 'art class', 'crayon set', 'paper wrapped color stick',
    'draw on the wall', 'kindergarten art', 'blunt tip', 'childrens art supplies', 'scribble',
    'waxy drawing stick', 'toddler art',
  ],
  tr: [
    'pastel boya', 'boyama', 'çocuk boyası', 'renkli kalem', 'anaokulu', 'boyama kitabı', 'el işi',
    'karalama', 'kreş etkinliği', 'resim dersi', 'çocuk resmi', 'boyama sayfası', 'duvarı boyamış',
    'kuru pastel', 'renk renk boya', 'çocukların boyadığı', 'boyama yapmak', 'ucu küt boya',
    'kağıt sarılı boya', 'anaokulu boyası', 'renkli resim yapmak', 'duvarı boyayan çocuk',
    'kalın renkli çubuk', 'boyayan', 'kağıda sarılı renkli çubuk', 'mumlu boya kalemi',
    'çocukların resim boyası',
  ],
};
