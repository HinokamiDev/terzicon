import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Jacket', tr: 'Ceket' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['blazer', 'coat', 'outerwear', 'suit'],
    tr: ['mont', 'kaban', 'dış giyim', 'takım elbise'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.4, 2],
          [16.6, 2],
          [21.4, 5.2],
          [22, 18.6],
          [18, 18.6, 0.4],
          [18, 22],
          [6, 22],
          [6, 18.6, 0.4],
          [2, 18.6],
          [2.6, 5.2],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: [
      'M8.2 2L12 9.8L15.8 2',
      'M12 9.8V22',
      ...(p.simple ? [] : ['M6 9.4V18.6M18 9.4V18.6']),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'jacket', 'coat', 'outerwear', 'overcoat', 'blazer', 'winter clothes', 'apparel', 'zip jacket',
    'windbreaker', 'clothing', 'fashion', 'its chilly need a layer', 'something to throw on',
    'denim jacket', 'leather jacket', 'puffer', 'bomber jacket', 'trench coat', 'anorak',
    'raincoat', 'tuxedo jacket', 'coats and jackets',
  ],
  tr: [
    'ceket', 'mont', 'kaban', 'dış giyim', 'hırka', 'yağmurluk', 'kışlık giysi', 'fermuarlı mont',
    'üstüme giyecek', 'palto', 'deri ceket', 'montlar', 'soğukta giyilen', 'mont al', 'parka',
    'üşüdüm üstüme bir şey', 'hava serinledi ne giysem', 'dışarı çıkarken giyilen', 'bleyzır',
    'caket', 'setre', 'blucin ceket', 'kot ceket', 'şişme mont', 'trençkot', 'bomber', 'kruvaze',
    'dış giyim koleksiyonu', 'vestiyere bırakılan',
  ],
};
