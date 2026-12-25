import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Sort', tr: 'Sırala' },
  hint: { en: 'The order of the list changes.', tr: 'Listenin sırası değişiyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['sort by', 'sorting'], tr: ['sıralama', 'en yeni'] },
  aliases: {
    sfSymbols: ['arrow.up.arrow.down'],
    lucide: ['arrow-up-down', 'arrow-down-up', 'arrows-sort'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M6.8 ${p.roundCaps ? 4 + p.weight / 2 : 4}V${20 - p.weight * 0.5}`,
      line(
        [
          [3.3, 16],
          [6.8, 19.5],
          [10.3, 16],
        ],
        noRadius(p),
      ),
      `M13 6H${p.roundCaps ? 21 : 22}M13 12H19M13 18H16`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sort', 'sorting', 'sort by', 'order by', 'reorder', 'ascending', 'descending', 'newest first',
    'price low to high', 'arrange list', 'up down arrows', 'alphabetical order', 'cheapest on top',
    'a to z', 'put in order', 'rank', 'best rated first', 'most recent on top',
    'smallest to largest', 'arrange', 'list order', 'by date', 'highest price first',
    'organize list',
  ],
  tr: [
    'sırala', 'sıralama', 'sıraya diz', 'en yeni', 'en ucuz', 'artan fiyat', 'azalan fiyat',
    'listeyi sırala', 'alfabetik sırala', 'yukarı aşağı ok', 'sırayı değiştir', 'en çok satanlar',
    'fiyata göre diz', 'önce yeniler', 'en ucuzu üstte olsun', 'pahalıdan ucuza', 'yakından uzağa',
    'a dan z ye', 'tarihe göre diz', 'puanı yüksek olanlar önce', 'düzene koy',
    'hangi sırayla gösterilsin', 'önerilen sıralama', 'derecelendir', 'aşağı ve yukarı bakan oklar',
    'en son eklenen üste gelsin', 'tertip et', 'küçükten büyüğe', 'büyükten küçüğe',
    'listeyi düzene sok',
  ],
};
