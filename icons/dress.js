import { path } from '#draw';

export const about = {
  name: { en: 'Dress', tr: 'Elbise' },
  label: { en: 'Dresses', tr: 'Elbise' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'baby'],
  words: { en: ['dresses'], tr: ['kız çocuk'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7, 2, 0.3],
          [9.4, 2, 0.3],
          [10.2, 5.2, 0.5],
          [13.8, 5.2, 0.5],
          [14.6, 2, 0.3],
          [17, 2, 0.3],
          [15.9, 10.2, 0.6],
          [20.4, 22, 0.6],
          [3.6, 22, 0.6],
          [8.1, 10.2, 0.6],
        ],
        p,
      ),
    ],
    details: ['M7.4 10.6H16.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dress', 'dresses', 'frock', 'gown', 'cocktail dress', 'evening dress', 'party dress',
    'summer dress', 'women dress', 'girls dress', 'formal wear', 'fancy outfit',
    'wedding guest outfit', 'what to wear to prom', 'graduation outfit', 'little black number',
    'one piece for women', 'princess outfit', 'skirt attached to top', 'maxi', 'floral midi',
    'ball outfit', 'bridesmaid', 'special occasion',
  ],
  tr: [
    'elbise', 'kokteyl elbisesi', 'abiye', 'kadın elbisesi', 'kız çocuk elbisesi', 'gece elbisesi',
    'şık elbise', 'askılı elbise', 'etekli kıyafet', 'düğünde giyeceğim', 'elbise reyonu',
    'yazlık elbise', 'davet kıyafeti', 'fistan', 'düğüne ne giysem', 'nişanda giyilecek',
    'mezuniyet kıyafeti', 'tek parça kadın kıyafeti', 'balo', 'kızıma prenses gibi', 'kına gecesi',
    'midi boy', 'uzun abiye', 'entari', 'rop', 'tuvalet kıyafeti', 'belden oturan etek',
    'yazın ince giysi', 'çiçekli uzun', 'sade siyah gece',
  ],
};
