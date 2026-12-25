import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Restroom', tr: 'Tuvalet' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['toilets', 'bathroom', 'wc', 'men and women'],
    tr: ['lavabo', 'kadın erkek', 'soyunma odası'],
  },
};

export function draw(p) {
  return {
    solid: [
      circle(6.6, 4.3, 2.3),
      circle(17.4, 4.3, 2.3),
      path(
        [
          [3, 8],
          [10.2, 8],
          [10.2, 14.6],
          [8.8, 14.6, 0],
          [8.8, 22],
          [4.4, 22],
          [4.4, 14.6, 0],
          [3, 14.6],
        ],
        evenRadius(p, 1.1),
      ),
      path(
        [
          [15.6, 8],
          [19.2, 8],
          [22, 16.6],
          [19.6, 16.6, 0],
          [19.6, 22],
          [15.2, 22],
          [15.2, 16.6, 0],
          [12.8, 16.6],
        ],
        evenRadius(p, 1.1),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'i need to pee', 'ladies and gents', 'mens room', 'ladies room', 'powder room', 'comfort break',
    'man and woman sign', 'stick figures', 'changing room', 'is there a toilet',
    'public convenience', 'guest bathroom', 'toilet', 'restroom', 'washroom', 'lavatory', 'loo',
    'toilet bowl', 'bathroom', 'potty', 'flush', 'public toilet', 'where is the toilet',
    'mens and womens room', 'facilities', 'rest room',
  ],
  tr: [
    'sıkıştım', 'ihtiyaç molası', 'çok acil tuvalet', 'mola yeri', 'abdesthane', 'memişhane',
    'yüznumara', 'bay bayan', 'erkek ve kadın işareti', 'çubuk adam ve etekli kadın',
    'misafir tuvaleti', 'engelli tuvaleti', 'bebek bakım odası', 'mağazada tuvalet var mı',
    'bay bayan kapısı', 'klozet', 'tuvalet', 'wc', 'alafranga tuvalet', 'lavabo nerede',
    'tuvalet nerede', 'helâ', 'ayakyolu', 'banyo klozeti', 'sifon', 'çişim geldi', 'umumi tuvalet',
    'klozet kapağı', 'sıhhi tesisat', 'tuvaletler', 'lavabo', 'tuvalete gitmem lazım',
    'kadın erkek tuvaleti', 'hela', 'klozet alanı', 'en yakın tuvalet', 'tesis tuvaleti',
    'kadın erkek figürü',
  ],
};
