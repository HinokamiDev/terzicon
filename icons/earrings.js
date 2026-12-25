import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Earrings', tr: 'Küpe' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['jewellery', 'dangling earrings', 'drop earrings'],
    tr: ['takı', 'sallantılı küpe', 'mücevher'],
  },
};

export function draw(p) {
  return {
    lines: [6.8, 17.2].map((x) => `M${round(x - 2)} 5A2 2 0 1 1 ${x} 7V10.6`),
    body: [6.8, 17.2].map((x) =>
      path(
        [
          [x, 10, 0.5],
          [x + 4.4, 16, 0.8],
          [x, 22, 0.5],
          [x - 4.4, 16, 0.8],
        ],
        evenRadius(p, 1.4),
      ),
    ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'earring', 'stud earrings', 'hoop earrings', 'hoops', 'pearl earrings', 'gold earrings',
    'diamond studs', 'clip on earrings', 'ear jewellery', 'worn on the ears',
    'pair of jewels for ears', 'ear piercing', 'tassel earrings', 'ear cuff', 'lost one earring',
    'something for my ears', 'gift earrings', 'hanging from the ear', 'silver earrings',
  ],
  tr: [
    'küpeler', 'küpe modelleri', 'kulağa takılan takı', 'kulak süsü', 'çivi küpe', 'halka küpe',
    'inci küpe', 'altın küpe', 'pırlanta küpe', 'tektaş küpe', 'klipsli küpe', 'mandallı küpe',
    'deliksiz kulak küpesi', 'kulak deldirme', 'kulaktan sarkan süs', 'bir çift takı',
    'püsküllü küpe', 'kıkırdak küpesi', 'damla küpe', 'gümüş küpe', 'kulağıma ne takayım',
    'küpemin teki kayboldu', 'kuyumcu vitrini', 'hediyelik küpe', 'gece takısı',
  ],
};
