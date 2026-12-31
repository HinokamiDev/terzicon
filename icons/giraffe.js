import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Giraffe', tr: 'Zürafa' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['long neck', 'tallest animal'],
    tr: ['uzun boyunlu', 'benekli hayvan'],
  },
};

/** Knobbed horns and a tall neck made of dark patches; the light between them is the pattern. */
export function draw(p) {
  const patch = (points) => path(points, evenRadius(p, 0.3));
  return {
    body: [
      'M11 5C13.4 4.6 15.8 5.4 16.5 7.8L17.2 10.6L11.2 12.2C9.6 12.4 8 12.6 6.8 12.8C5.6 13 4.8 13.2 4 13C2.4 12.6 1.8 11.2 2.2 10C2.7 8.9 4.2 8.6 5.4 7.9C7.2 6.8 8.8 5.5 11 5z',
    ],
    solid: [
      circle(9.9, 2.9, 1.4),
      circle(14.7, 2.9, 1.4),
      'M9.2 3L10.2 6H11.6L10.6 3z',
      'M14 3L13.4 6H14.8L15.4 3z',
      'M15.4 6.8C16.6 5.2 19 4.8 21.6 5.8C20.8 8.2 18.6 9.4 16.4 9.2z',
      patch([
        [11, 13.5],
        [15.2, 12.4],
        [14.6, 15.4],
        [11, 16.2],
      ]),
      patch([
        [16.4, 12.1],
        [17.6, 11.8],
        [18.7, 15.9],
        [15.8, 15.9],
      ]),
      patch([
        [11, 17.4],
        [14.5, 16.6],
        [16.8, 18.8],
        [16.2, 22.2],
        [10.8, 22.2],
      ]),
      patch([
        [16.1, 17.1],
        [19, 17.1],
        [20.4, 22.2],
        [17.4, 22.2],
        [18, 18.7],
      ]),
    ],
    dots: [circle(11.4, 8.5, 1.1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'giraffe', 'long neck', 'tall animal', 'spots', 'africa', 'savanna', 'zoo', 'wildlife',
    'spotted', 'height chart', 'herbivore', 'nursery animal', 'tallest animal', 'how tall am i',
    'safari animal', 'giraffe neck', 'eats leaves from trees', 'baby giraffe', 'really long neck',
    'brown patches', 'reaches treetops', 'growth chart kids',
    'very tall person', 'little horns on head', 'yellow with brown spots', 'taller than trees',
    'purple tongue',
  ],
  tr: [
    'zürafa', 'uzun boyunlu', 'uzun boylu hayvan', 'benekli hayvan', 'afrika', 'savan',
    'hayvanat bahçesi', 'yaban hayatı', 'uzun boyun', 'kahverengi lekeli', 'yaprak yiyen',
    'boy ölçer', 'çocuk odası', 'zürafa boynu', 'en uzun hayvan', 'boyum kaç', 'yavru zürafa',
    'boyu yetişen', 'boynu upuzun', 'sarı kahverengi benekli', 'ağacın tepesinden yiyen',
    'kısa boynuzcuklu', 'en yüksek hayvan', 'boy çizelgesi', 'safaride görülen uzun',
    'upuzun bacaklı', 'uzun boylu insan', 'oyuncakçı maskotu', 'mor dilli', 'yukarıdan bakan',
    'zürafalar', 'ağaç yaprağı yiyen',
  ],
};
