import { capInset, movePath, round } from '#draw';

export const about = {
  name: { en: 'Eggplant', tr: 'Patlıcan' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['aubergine', 'purple vegetable'], tr: ['kızartma', 'karnıyarık', 'mor sebze'] },
};

export function draw(p) {
  return {
    body: [
      'M14.8 7.2C18.6 9.8 18.8 15.4 15.2 18.8C11.6 22.4 5.2 23 2.8 19.8C.8 17 2.8 13.8 6 13.2C9 12.6 9.4 11.6 10.2 9.4C11 7.2 12.8 6 14.8 7.2z',
    ].map((d) => movePath(d, 0.4, -0.4)),
    solid: [
      'M10.8 7.2C12 4.4 17.4 3.8 19.6 7.4C20.6 9 20.8 10.8 20.4 12.4C18.6 9.6 15.6 8.4 10.8 7.2z',
    ],
    lines: [`M17.4 5.8L${round(20 - capInset(p) * 0.6)} ${round(2.6 + capInset(p) * 0.7)}`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'eggplant', 'aubergine', 'brinjal', 'purple vegetable', 'vegetable', 'veggie', 'produce',
    'greengrocer', 'vegetarian', 'moussaka ingredient', 'food', 'summer vegetable', 'nightshade',
    'baba ganoush', 'eggplant parmesan', 'melanzane', 'ratatouille', 'grilled aubergine',
    'purple with green stem', 'purple emoji', 'stuffed eggplant', 'melongene', 'bitter when raw',
    'farmers market veg', 'shiny purple',
  ],
  tr: [
    'patlıcan', 'mor sebze', 'sebze', 'manav', 'kemer patlıcan', 'bostan patlıcanı',
    'patlıcan yemeği', 'karnıyarık', 'imam bayıldı', 'közlenmiş patlıcan', 'sebze reyonu',
    'yaz sebzesi', 'vejetaryen', 'pazar', 'mor renkli uzun', 'badılcan', 'badıncan', 'balcan',
    'ali nazik', 'musakka', 'patlıcan kebabı', 'hünkar beğendi', 'acı çıkan patlıcan',
    'köz patlıcan salatası', 'kızartma yaz yemeği', 'sapı yeşil mor', 'mor emoji', 'topan patlıcan',
    'turşusu olan mor', 'babagannuş', 'şakşuka',
  ],
};
