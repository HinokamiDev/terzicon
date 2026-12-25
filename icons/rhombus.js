import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Rhombus', tr: 'Eşkenar dörtgen' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['diamond shape', 'lozenge', 'tilted square'],
    tr: ['baklava dilimi', 'baklava deseni', 'karo şekli'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 2.2);
  // Rounding shortens the sharper tips at the sides more than the ones at the top.
  const x = round(10.4 + soft.radius * 0.5);
  const y = round(8.8 + soft.radius * 0.28);
  return {
    body: [
      path(
        [
          [12, 12 - y],
          [12 + x, 12],
          [12, 12 + y],
          [12 - x, 12],
        ],
        soft,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rhombus shape', 'diamond outline', 'four equal slanted sides', 'slanted square',
    'draw a rhombus', 'diamond polygon', 'baseball diamond', 'argyle', 'decision shape',
    'flowchart decision', 'quadrilateral with equal sides', 'kite like shape', 'geometry rhombus',
    'square on its corner', 'rhomb', 'parallelogram', 'empty diamond', 'square standing on its tip',
    'pattern on socks', 'card suit red shape', 'warning sign shape', 'kite with equal sides',
    'baklava cut', 'quilt pattern', 'diagonals at right angles', 'geometry homework',
    'road sign shape', 'harlequin pattern', 'turned square',
  ],
  tr: [
    'eşkenar dörtgen çiz', 'baklava şekli', 'baklava biçiminde', 'yan dönmüş kare', 'eğik kare',
    'köşesi üstünde duran kare', 'dört kenarı eşit eğik', 'akış şemasında karar', 'karar kutusu',
    'dörtgen çeşitleri', 'paralelkenar', 'içi boş baklava', 'iskambildeki karo',
    'geometri eşkenar dörtgen', 'elmas şekli', 'uçurtma gibi şekil', 'halıdaki desen',
    'kilim motifi', 'baklava dilimi gibi', 'kareyi yan çevir', 'tepesi sivri kare', 'karo', 'romb',
    'muin', 'eşkenar paralelkenar', 'çorap deseni', 'trafik levhası şekli',
    'köşegenleri dik kesişen', 'geometri ödevi', 'ana yol levhası',
  ],
};
