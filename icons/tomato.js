import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Tomato', tr: 'Domates' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['tomato paste', 'vegetable', 'ketchup'],
    tr: ['salça', 'domates sosu', 'sebze', 'menemen'],
  },
};

export function draw(p) {
  return {
    body: ['M12 6C16 4.4 22 6.6 22 13C22 18.4 18 21.8 12 21.8S2 18.4 2 13C2 6.6 8 4.4 12 6z'],
    lines: [`M12 6.4V${round(2 + capInset(p))}`],
    dots: [
      path(
        [
          [12, 5.4],
          [13.6, 8],
          [17.4, 7.6],
          [15, 10.2],
          [12, 13],
          [9, 10.2],
          [6.6, 7.6],
          [10.4, 8],
        ],
        evenRadius(p, 0.4),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tomato', 'tomatoes', 'cherry tomato', 'tomato sauce', 'red vegetable', 'ketchup ingredient',
    'fresh tomato', 'vine tomato', 'salad tomato', 'tomato soup', 'tomato paste', 'produce',
    'for the salad', 'goes in a sandwich', 'pizza sauce base', 'squishy red thing', 'plum tomato',
    'sun dried', 'beefsteak tomato', 'greenhouse', 'grow your own', 'passata',
    'thrown at bad actors', 'red with green top',
  ],
  tr: [
    'domates', 'kırmızı sebze', 'salçalık domates', 'çeri domates', 'domates sosu',
    'salata domatesi', 'salça', 'yuvarlak kırmızı yeşil saplı', 'manav domates', 'sofralık domates',
    'domates çorbası', 'taze domates', 'sebze meyve', 'pazar alışverişi domates',
    'salata yapacağım', 'yemeğin kırmızısı', 'kahvaltıda peynirin yanına', 'sıkınca suyu fışkıran',
    'ketçap', 'domat', 'domatis', 'pembe domates', 'kurutulmuş domates', 'tarla domatesi',
    'salkım domates', 'sera', 'ezme', 'çoban salata', 'kabuğunu soymak',
  ],
};
