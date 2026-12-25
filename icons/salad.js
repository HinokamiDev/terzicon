import { circle } from '#draw';

export const about = {
  name: { en: 'Salad', tr: 'Salata' },
  topic: 'Food and drink',
  sectors: ['food', 'health'],
  words: {
    en: ['green salad', 'diet', 'vegetarian', 'healthy meal'],
    tr: ['yeşillik', 'diyet', 'vejetaryen', 'sağlıklı yemek'],
  },
};

export function draw() {
  return {
    body: ['M2 12H22C22 17 19 20.2 15.6 21.6H8.4C5 20.2 2 17 2 12z'],
    solid: [
      'M4.4 10.8C3 6.4 5.4 3 10.4 2.6C12 6.4 10.8 9.8 8.6 10.8z',
      circle(15.4, 7, 3.1),
      'M12.6 10.8L20.4 10.8L20 9.4L13 9.4z',
    ].slice(0, 2),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'salad', 'salad bowl', 'green salad', 'healthy meal', 'vegetarian', 'light meal', 'diet meal',
    'mixed greens', 'veggie bowl', 'side salad', 'healthy food', 'lettuce', 'diet menu', 'greens',
    'salad bar', 'low calorie', 'fresh food',
  ],
  tr: [
    'salata', 'salata kasesi', 'yeşil salata', 'mevsim salata', 'sağlıklı öğün', 'hafif yemek',
    'diyet', 'vegan', 'vejetaryen', 'etsiz yemek', 'çoban salata', 'sağlıklı menü', 'kasede sebze',
    'fit beslenme', 'mevsim salatası', 'marul', 'sağlıklı yemek', 'diyet menüsü', 'hafif öğün',
    'yeşillik', 'vegan yemek', 'salata bar', 'kalorisi düşük', 'fit menü', 'sebze tabağı',
    'domatesli marul',
  ],
};
