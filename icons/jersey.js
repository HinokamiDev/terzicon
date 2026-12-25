import { evenRadius, line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Jersey', tr: 'Forma' },
  topic: 'Games and culture',
  sectors: ['fashion', 'books'],
  words: {
    en: ['football shirt', 'team kit', 'sports shirt'],
    tr: ['takım forması', 'maç forması', 'numaralı forma', 'taraftar ürünü'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.8, 2.4, 0.4],
          [9.8, 5, 0.6],
          [14.2, 5, 0.6],
          [16.2, 2.4, 0.4],
          [22, 6.8, 0.4],
          [19.8, 11, 0.4],
          [17.8, 10, 0.2],
          [17.8, 21.6, 0.6],
          [6.2, 21.6, 0.6],
          [6.2, 10, 0.2],
          [4.2, 11, 0.4],
          [2, 6.8, 0.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: [
      line(
        [
          [9.8, 10.4],
          [14.2, 10.4],
          [11.4, 17.6],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'jersey', 'sports jersey', 'soccer jersey', 'basketball jersey', 'team shirt', 'home kit',
    'away kit', 'football kit', 'shirt with number', 'name and number printing', 'player shirt',
    'fan shirt', 'supporter gear', 'official merchandise', 'club shop', 'team uniform',
    'athletic wear', 'match day shirt', 'custom jersey', 'squad kit', 'national team shirt',
  ],
  tr: [
    'forma', 'futbol forması', 'basketbol forması', 'voleybol forması', 'milli takım forması',
    'takım tişörtü', 'sırtında numara olan', 'sırtında isim yazan', 'isim numara baskısı',
    'oyuncu forması', 'iç saha forması', 'deplasman forması', 'sezon forması', 'lisanslı ürün',
    'kulüp mağazası', 'taraftar tişörtü', 'maça giyilecek', 'takımımı destekliyorum',
    'spor tişörtü', 'atlet ve forma', 'takım kıyafeti', 'sporcu kıyafeti', 'okul takımı forması',
    'halı saha forması', 'forma yaptır',
  ],
};
