import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Backpack', tr: 'Sırt çantası' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'travel', 'education'],
  words: {
    en: ['school bag', 'rucksack', 'traveller bag'],
    tr: ['okul çantası', 'gezgin çantası', 'sırt çantalı'],
  },
  aliases: { sfSymbols: ['backpack'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [4, 5, { radius: 5 }],
          [20, 5, { radius: 5 }],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    lines: [
      line(
        [
          [9, 5.6],
          [9, 2 + half],
          [15, 2 + half],
          [15, 5.6],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    details: p.simple ? ['M8 14.4H16'] : ['M8.4 9.4H15.6', 'M7.6 22V14.4H16.4V22'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bag for school', 'worn on your back', 'two straps', 'laptop bag', 'backpacking',
    'budget travel', 'school supplies', 'solo travel', 'gap year', 'bag for books', 'satchel',
    'backpack', 'rucksack', 'school bag', 'knapsack', 'bookbag', 'travel bag', 'hiking pack',
    'back to school', 'daypack', 'camping gear', 'student', 'carry my stuff', 'pack',
  ],
  tr: [
    'okul başlıyor', 'çocuğa okul için çanta', 'beslenme ve kitap taşıma', 'laptop çantası',
    'sırta takılan çanta', 'ucuz gezi', 'kırtasiye', 'iki omuza asılan', 'fermuarlı cepli çanta',
    'macera', 'tek başına gezmek', 'çantamı topladım', 'okul ihtiyaçları', 'sırt çantası',
    'okul çantası', 'çanta', 'seyahat çantası', 'kamp çantası', 'omuza takılan çanta',
    'iki askılı çanta', 'okula dönüş', 'okul alışverişi', 'gezgin', 'yürüyüşe çıkıyorum',
    'dağ çantası', 'eşyalarımı taşıyacağım', 'öğrenci',
  ],
};
