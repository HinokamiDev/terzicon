import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Sort descending', tr: 'Azalan sırala' },
  topic: 'Search and navigation',
  sectors: ['software', 'shopping'],
  words: {
    en: ['descending order', 'largest first', 'high to low', 'z to a'],
    tr: ['azalan sıralama', 'büyükten küçüğe', 'yüksekten düşüğe', 'azalan düzen'],
  },
};

export function draw(p) {
  const tip = round(21.4 - tipInset(p));
  const a = round(2 + capInset(p));
  return {
    lines: [
      `M17.6 ${round(2.6 + capInset(p))}V${tip - 0.4}`,
      line(
        [
          [14.1, tip - 3.5],
          [17.6, tip],
          [21.1, tip - 3.5],
        ],
        noRadius(p),
      ),
      `M${a} 5H12.6M${a} 9.7H10.2M${a} 14.3H7.8M${a} 19H5.4`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'price high to low', 'most expensive first', 'newest first', 'reverse alphabetical',
    'from large to small', 'sort down', 'decreasing order', 'arrow down with lines',
    'lines getting shorter', 'highest price first', 'sort z to a', 'highest first',
    'top scores first', 'sort by largest', 'biggest on top', 'show me the priciest first',
    'latest on top', 'flip the order', 'lines shrinking downwards', 'desc', 'order by highest',
    'sort by newest', 'biggest number first', 'rank from the top', 'ten to one', 'long line on top',
  ],
  tr: [
    'fiyat yüksekten düşüğe', 'en pahalı önce', 'önce en pahalı', 'yeniden eskiye',
    'zden aya sırala', 'büyükten başla', 'çoktan aza', 'aşağı ok ve çizgiler', 'kısalan çizgiler',
    'pahalıdan ucuza', 'en yüksek üstte', 'en çok satan üstte', 'ondan bire', 'azalarak gitsin',
    'en büyük başta', 'puanı yüksek olan önce', 'en pahalısını göreyim', 'en yenisi en başta olsun',
    'tersten sırala', 'yukarıdan aşağı küçülen çizgiler', 'son eklenen üstte', 'büyüğü üste al',
    'fiyata göre azalan', 'dan a ya', 'puana göre sırala', 'en çoktan en aza', 'en yeniler önce',
    'tersten alfabetik', 'sıralamayı ters çevir', 'en yüksek maaş önce',
  ],
};
