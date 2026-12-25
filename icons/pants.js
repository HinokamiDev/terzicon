import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Pants', tr: 'Pantolon' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['trousers', 'jeans', 'bottoms', 'denim'],
    tr: ['kot pantolon', 'jean', 'alt giyim', 'eşofman altı'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.4, 2],
          [18.6, 2],
          [20.4, 22],
          [14, 22],
          [12, 10.8, 0.4],
          [10, 22],
          [3.6, 22],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    details: ['M4.6 6.2H19.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'worn on legs', 'two legs clothing', 'what goes with this top', 'waist size', 'leg length',
    'slacks', 'chinos', 'leggings', 'sweatpants', 'high waisted', 'cargo pants',
    'too long in the leg', 'jeans', 'blue jeans', 'pants', 'trousers', 'denim pants', 'casual wear',
    'bottoms', 'skinny jeans', 'clothing', 'apparel', 'dungarees', 'five pocket',
  ],
  tr: [
    'bacağa giyilen', 'iki bacaklı giysi', 'belim kaç beden', 'paçası uzun geldi', 'kumaş pantolon',
    'keten pantolon', 'tayt', 'şalvar', 'yüksek bel', 'eşofman', 'altıma ne giysem',
    'beden otuz iki', 'pantol', 'kargo pantolon', 'kısa paça', 'kot pantolon', 'kot', 'blucin',
    'jean', 'pantolon', 'denim', 'mavi pantolon', 'kadın kot', 'erkek kot', 'alt giyim', 'dar paça',
    'bol paça', 'günlük giyim', 'kot modelleri', 'cepli pantolon',
  ],
};
