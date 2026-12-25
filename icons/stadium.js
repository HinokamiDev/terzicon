import { capInset, ellipse, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Stadium', tr: 'Stadyum' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['arena', 'pitch', 'sports ground', 'football field'],
    tr: ['stat', 'maç sahası', 'saha', 'tribün'],
  },
};

export function draw(p) {
  return {
    body: [
      'M2 10.4C2 7.6 6.4 6 12 6S22 7.6 22 10.4L20.6 17.4C20 20.2 16.6 22 12 22S4 20.2 3.4 17.4z',
    ],
    dots: [ellipse(p.simple ? 5.8 : 6.2, p.simple ? 1.5 : 1.7, 0, 12, 10.4)],
    details: p.simple ? ['M12 15.4V22'] : ['M8.2 15.4V22M15.8 15.4V22'],
    lines: [`M5.4 8V${round(2 + capInset(p))}M16 6.6V${round(2 + capInset(p))}`],
    solid: [
      path(
        [
          [5.4, 1.9],
          [9.8, 3.4],
          [5.4, 4.9],
        ],
        noRadius(p),
      ),
      path(
        [
          [16, 1.9],
          [20.4, 3.4],
          [16, 4.9],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stadium', 'sports ground', 'football ground', 'match venue', 'pitch', 'grandstand',
    'bleachers', 'concert venue', 'sports complex', 'championship', 'game day', 'ballpark',
    'where the match is', 'big oval building', 'thousands of fans', 'coliseum', 'amphitheater',
    'season ticket', 'home ground', 'away game', 'stadium tour', 'olympic stadium', 'floodlights',
    'super bowl venue',
  ],
  tr: [
    'stadyum', 'stat', 'stad', 'maç alanı', 'saha', 'futbol sahası', 'tribün', 'arena',
    'maç izlemek', 'spor kompleksi', 'konser alanı', 'maça gitmek', 'şampiyona', 'statta yerim',
    'spor tesisi', 'derbi nerede oynanacak', 'taraftarların toplandığı yer', 'büyük oval bina',
    'içinde top oynanan bina', 'stadyum turu', 'maç bileti', 'deplasmana gitmek', 'kombine kart',
    'numaralı tribün', 'açık tribün', 'kale arkası', 'olimpiyat stadı', 'kolezyum gibi',
    'stadyuma nasıl gidilir', 'konser stadı',
  ],
};
