import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Pyramid', tr: 'Piramit' },
  topic: 'School and science',
  sectors: ['education', 'travel'],
  words: {
    en: ['square pyramid', 'egyptian pyramid', 'tetrahedron'],
    tr: ['mısır piramidi', 'üçgen yüzlü cisim', 'kare piramit'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1.3);
  return {
    body: [
      path(
        [
          [12, 2.6 - soft.radius * 0.6],
          [22, 16.4],
          [9.6, 21.6],
          [2, 16.4],
        ],
        soft,
      ),
    ],
    details: ['M12 2L9.6 21.6'],
    cutouts: ['M12.3 -0.6L9.3 24'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pyramid', 'egypt', 'geometry solid', 'solid shape', '3d shape', 'triangle solid', 'ancient',
    'pharaoh', 'monument', 'polyhedron', 'giza', 'ancient tomb', 'pointed solid',
    'volume of a pyramid', '3d triangle', 'desert monument', 'wonder of the world', 'cheops',
    'mummy', 'sphinx', 'cairo tour', 'pharaohs grave', 'built by aliens', 'mayan temple',
    'louvre entrance', 'triangular sides square base', 'sand and camels', 'triangle with depth',
    'geometric solids quiz',
  ],
  tr: [
    'piramit', 'mısır piramitleri', 'üç boyutlu üçgen', 'geometrik şekil', 'katı cisim',
    'antik yapı', 'firavun', '3 boyutlu şekil', 'üçgen yapı', 'firavun mezarı', 'piramidin hacmi',
    'sivri tepeli cisim', 'çöldeki anıt', 'dünyanın yedi harikası', 'gize', 'antik mısır',
    'tabanı kare olan cisim', 'keops', 'mumya', 'sfenks', 'mısır turu', 'kahire gezisi',
    'firavunların mezarı', 'kumdaki üçgen dev', 'geometri cisimleri', 'yanları üçgen altı kare',
    'piramid', 'ehram', 'maya tapınağı', 'louvre girişi', 'katı cisimler testi',
    'uzaylılar mı yaptı',
  ],
};
