import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Trending up', tr: 'Yükseliş' },
  topic: 'Software and work',
  sectors: ['core'],
  words: {
    en: ['growth', 'rising', 'best seller', 'popular', 'increase'],
    tr: ['artış', 'yükselen', 'çok satan', 'popüler', 'büyüme'],
  },
};

export function draw(p) {
  const x = 22 - tipInset(p) * 0.6;
  return {
    lines: [
      line(
        [
          [2.6 + capInset(p), 17.6],
          [8.8, 11.2],
          [13, 15],
          [x - 0.6, 6.6],
        ],
        noRadius(p),
      ),
      line(
        [
          [15.2, 6],
          [round(22 - p.weight / 2), 6],
          [round(22 - p.weight / 2), 12.8],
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
    'trending', 'uptrend', 'going up', 'upward arrow', 'line going up', 'sales growth', 'profit up',
    'on the rise', 'whats hot', 'most popular', 'in demand', 'price went up', 'gains',
    'improvement', 'performance boost', 'business is growing', 'grow my business', 'stock up',
    'rally', 'top searches',
  ],
  tr: [
    'yukarı ok', 'yukarı giden çizgi', 'artıyor', 'yükseliyor', 'trendler', 'trend ürünler',
    'çok aranan', 'en çok okunan', 'gündemde', 'öne çıkan', 'çok satanlar', 'satışlar arttı',
    'satışlarım artsın', 'kâr artışı', 'işler iyi gidiyor', 'zam geldi', 'fiyatı arttı',
    'borsa yükseldi', 'gelişme', 'ilerleme', 'performans artışı', 'şu an ne moda',
    'herkes ne alıyor', 'işimi büyütmek istiyorum', 'değer kazandı', 'yokuş yukarı ok',
  ],
};
