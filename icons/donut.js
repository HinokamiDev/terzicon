import { circle } from '#draw';

export const about = {
  name: { en: 'Donut', tr: 'Donut' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['doughnut', 'glazed ring', 'sweet ring'],
    tr: ['halka tatlı', 'şekerli çörek', 'lokma'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [circle(12, 12, 2.8)],
    dots: p.simple
      ? null
      : [
          [7.4, 7.2],
          [12.8, 5.4],
          [17.2, 8.6],
          [17.8, 14],
          [14, 17.8],
          [8.4, 17.2],
          [5.6, 12.4],
        ].map(([x, y]) => circle(x, y, 0.85)),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'doughnut', 'ring cake', 'glazed donut', 'sprinkles', 'dessert', 'sweet', 'bakery', 'pastry',
    'fried dough', 'coffee snack', 'treat', 'chocolate donut', 'sweet bagel', 'cake with a hole',
    'what cops eat', 'homer simpson snack', 'box of a dozen', 'bring treats to the office',
    'cruller', 'beignet', 'jelly filled', 'morning coffee treat', 'donut shop',
    'icing with sprinkles',
  ],
  tr: [
    'donut', 'donat', 'halka tatlı', 'ortası delik tatlı', 'çikolatalı donut', 'lokma',
    'şekerli halka', 'pembe soslu halka', 'tatlı', 'hamur tatlısı', 'fırın', 'pastane',
    'kahve yanı tatlı', 'tatlı krizi', 'süslemeli halka', 'simit gibi tatlı', 'ortası boş çörek',
    'polislerin yediği tatlı', 'homer simpsonın yediği', 'donıt', 'donat dükkanı', 'şekerli simit',
    'berliner', 'pişi gibi tatlı', 'kutuda altılı tatlı', 'ofise tatlı götür', 'glazürlü hamur',
    'renkli şekerleme serpilmiş', 'çörek dükkanı', 'sabah kahvesinin yanına',
  ],
};
