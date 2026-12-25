import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Pitcher', tr: 'Sürahi' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'food'],
  words: {
    en: ['jug', 'carafe', 'water jug'],
    tr: ['su sürahisi', 'karaf', 'testi', 'limonata sürahisi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 2, 0.5],
          [15, 2, 0.7],
          [14.4, 8.4],
          [16.4, 13.4],
          [15.4, 22],
          [5, 22],
          [4, 13.4],
          [5.8, 8.4],
        ],
        evenRadius(p, 1.9),
      ),
    ],
    lines: [
      line(
        [
          [14.8, 5.6],
          [21 - p.weight / 2, 5.6],
          [21 - p.weight / 2, 15.4],
          [16.4, 15.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: ['M4.4 13.6H16'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'jug', 'pitcher of water', 'lemonade jug', 'decanter', 'ewer', 'juice jug', 'glass pitcher',
    'jug with handle', 'container with spout', 'pour a drink', 'pour water', 'refill water',
    'serve water at table', 'iced water', 'by the pitcher', 'sharing drinks', 'water for the table',
    'thing you pour from', 'large drink', 'jug set', 'sangria pitcher',
  ],
  tr: [
    'sürahi', 'cam sürahi', 'ayran sürahisi', 'su kabı', 'ibrik', 'güğüm', 'kulplu su kabı',
    'ağzı gagalı kap', 'bardaklara su doldurduğumuz şey', 'sofraya su koyduğumuz kap',
    'masaya su getir', 'su doldur', 'bardağıma dökeyim', 'içecek doldurma', 'bir sürahi limonata',
    'sürahiyle servis', 'büyük boy içecek', 'paylaşımlık içecek', 'herkese yetecek su',
    'su ısıtmayan sürahi', 'buzlu su', 'komposto sürahisi', 'şerbet sürahisi',
    'meyve suyu sürahisi', 'dökme ağzı olan', 'testi gibi kap', 'sürahi takımı',
  ],
};
