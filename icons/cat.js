import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Cat', tr: 'Kedi' },
  topic: 'Weather and nature',
  sectors: ['home'],
  words: { en: ['pet', 'cat food', 'kitten'], tr: ['evcil hayvan', 'kedi maması', 'pet shop'] },
  aliases: { sfSymbols: ['cat'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3, 2.4, 0.6],
          [8.8, 6, 0.6],
          [15.2, 6, 0.6],
          [21, 2.4, 0.6],
          [21, 21.4, { radius: 8 }],
          [3, 21.4, { radius: 8 }],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    dots: [
      circle(8.6, 12.4, 1.35),
      circle(15.4, 12.4, 1.35),
      path(
        [
          [10.4, 15.2],
          [13.6, 15.2],
          [12, 17],
        ],
        evenRadius(p, 0.3),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cat litter', 'food for my cat', 'purring animal', 'pointy ears and whiskers', 'pussycat',
    'cat toys', 'scratching post', 'stray cats', 'vet', 'can i bring my cat', 'cat lover', 'moggy',
    'cat', 'kitten', 'kitty', 'feline', 'pet', 'meow', 'cat food', 'house cat', 'cat supplies',
    'domestic cat', 'adopt a cat', 'animal',
  ],
  tr: [
    'kedime mama alacağım', 'kumu bitti', 'kedi kumu', 'tırmalayan hayvan', 'mırlayan',
    'bıyıklı sivri kulaklı', 'miyavlayan', 'pisicik', 'kedi oyuncağı', 'tırmalama tahtası',
    'sokak hayvanları', 'veteriner', 'kedimle gelebilir miyim', 'kedi kısırlaştırma', 'kedi sever',
    'kedi', 'pisi', 'kedicik', 'yavru kedi', 'evcil hayvan', 'miyav', 'kedi maması', 'kedim için',
    'tekir', 'sarman', 'kedi ürünleri', 'patili dost', 'ev kedisi', 'kedi sahiplenme',
    'kedi veterineri',
  ],
};
