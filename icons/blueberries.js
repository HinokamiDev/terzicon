import { circle, round } from '#draw';

export const about = {
  name: { en: 'Blueberries', tr: 'Yaban mersini' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['blueberry', 'berries', 'bilberry', 'forest fruit'],
    tr: ['maviyemiş', 'likapa', 'orman meyvesi', 'dağ mersini'],
  },
};

/** The open crown on top of a berry; without it these are cherries. */
const crown = (x, y, r, turn) =>
  'M' +
  Array.from({ length: 10 }, (_, i) => {
    const a = turn + (i * Math.PI) / 5;
    const reach = i % 2 ? r * 0.56 : r;
    return `${round(x + reach * Math.cos(a))} ${round(y + reach * Math.sin(a))}`;
  }).join('L') +
  'z';

export function draw(p) {
  return {
    body: [circle(7.9, 15.7, 5.9), circle(17.4, 8.6, 4.8), circle(18.3, 18.1, 3.8)],
    dots: [
      crown(8.4, 15.2, p.simple ? 2.5 : 2.8, -1.2),
      crown(17.5, 8.4, p.simple ? 1.8 : 2, -1.2),
      ...(p.simple ? [] : [crown(18.4, 18, 1.3, -1.2)]),
    ],
    solid: ['M10.4 7.8C10.8 4 8.2 1.8 3 2C3.2 6.4 6.2 8.6 10.4 7.8z'],
  };
}
export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'berry', 'blue fruit', 'wild berries', 'small round fruit', 'superfood', 'antioxidants',
    'blueberry muffin', 'blueberry jam', 'berry smoothie', 'mixed berries', 'blueberry pancakes',
    'frozen berries', 'small purple fruit', 'healthy snack', 'berry picking', 'oatmeal topping',
    'berry topping', 'small blue fruit', 'blue balls with crown', 'muffin fruit', 'pancake topping',
    'antioxidant fruit', 'blueberry pie', 'smoothie fruit', 'grows on bushes', 'huckleberry',
    'purple blue round fruit',
  ],
  tr: [
    'mavi yemiş', 'mavi meyve', 'küçük mor meyve', 'çoban üzümü', 'orman meyveleri',
    'kırmızı orman meyveleri', 'antioksidan', 'süper gıda', 'yaban mersini reçeli',
    'yaban mersinli kek', 'meyveli yulaf', 'donmuş meyve', 'kahvaltı gevreği üstü',
    'smoothie malzemesi', 'sağlıklı atıştırmalık', 'karadeniz meyvesi', 'küçük mavi meyve',
    'mor yuvarlak meyveler', 'pankek üstündeki meyve', 'muffin içindeki mavi', 'tepesi taçlı meyve',
    'çalıda yetişen meyve', 'antioksidan meyve', 'yoğurda konan mavi meyve', 'rize yaylası meyvesi',
    'ayı üzümü', 'çay üzümü', 'smoothie meyvesi', 'iki üç mavi top', 'mavi yemiş reçeli',
  ],
};
