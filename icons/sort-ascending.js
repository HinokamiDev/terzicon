import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Sort ascending', tr: 'Artan sırala' },
  topic: 'Search and navigation',
  sectors: ['software', 'shopping'],
  words: {
    en: ['ascending order', 'smallest first', 'low to high', 'a to z'],
    tr: ['artan sıralama', 'küçükten büyüğe', 'düşükten yükseğe', 'artan'],
  },
};

export function draw(p) {
  const tip = round(2.6 + tipInset(p));
  const a = round(2 + capInset(p));
  return {
    lines: [
      `M17.6 ${round(21.4 - capInset(p))}V${tip + 0.4}`,
      line(
        [
          [14.1, tip + 3.5],
          [17.6, tip],
          [21.1, tip + 3.5],
        ],
        noRadius(p),
      ),
      `M${a} 5H5.4M${a} 9.7H7.8M${a} 14.3H10.2M${a} 19H12.6`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'price low to high', 'cheapest first', 'oldest first', 'alphabetical order',
    'from small to large', 'sort up', 'increasing order', 'arrow up with lines',
    'lines getting longer', 'lowest price first', 'sort a to z', 'lowest first', 'sort by smallest',
    'growing list', 'from one to ten', 'show me the cheapest', 'put the smallest on top',
    'bars like stairs going up', 'asc', 'shortest to longest', 'lightest to heaviest',
    'earliest date first', 'arrange names from a', 'lowest to highest', 'rank from the bottom',
    'cheap ones at the top',
  ],
  tr: [
    'fiyat düşükten yükseğe', 'en ucuz önce', 'önce en ucuz', 'en eskiden yeniye',
    'alfabetik sırala', 'adan zye sırala', 'küçükten başla', 'azdan çoğa', 'artan fiyat',
    'yukarı ok ve çizgiler', 'uzayan çizgiler', 'ucuzdan pahalıya', 'en düşük üstte',
    'sıralamayı ters çevir', 'birden ona', 'artarak gitsin', 'en küçük başta',
    'en uygun fiyat başta olsun', 'bütçeme göre diz', 'küçüğü öne al', 'listeyi alfabeye göre diz',
    'isimleri a dan başlat', 'gittikçe uzayan çizgiler', 'merdiven gibi büyüyen çizgiler',
    'sıfırdan yukarı doğru', 'ucuz olanlar başa gelsin', 'eski tarihli başa gelsin',
    'boyuna göre diz', 'kısadan uzuna', 'hafiften ağıra', 'fiyata göre artan',
  ],
};
