import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Wheat', tr: 'Buğday' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['grain', 'gluten', 'cereal', 'flour', 'gluten free'],
    tr: ['tahıl', 'glüten', 'başak', 'un', 'glütensiz'],
  },
};

export function draw(p) {
  const grains = (y) => [
    `M12.6 ${round(y + 4.8)}C12.6 ${round(y + 1.6)} 14.6 ${y} 17.8 ${y}C17.8 ${round(y + 3.2)} 15.8 ${round(y + 4.8)} 12.6 ${round(y + 4.8)}z`,
    `M11.4 ${round(y + 4.8)}C11.4 ${round(y + 1.6)} 9.4 ${y} 6.2 ${y}C6.2 ${round(y + 3.2)} 8.2 ${round(y + 4.8)} 11.4 ${round(y + 4.8)}z`,
  ];
  return {
    solid: [
      'M12 1.8C14 3.8 14 6 12 8C10 6 10 3.8 12 1.8z',
      ...grains(6),
      ...grains(10.6),
      ...grains(15.2),
    ],
    lines: [`M12 9V${round(22.4 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what bread is made of', 'coeliac', 'celiac', 'gluten intolerance', 'allergen', 'whole grain',
    'oats', 'bakery', 'stalk of grain', 'field crop', 'contains wheat', 'bread flour', 'wheat',
    'grain', 'cereal', 'crop', 'harvest', 'agriculture', 'farming', 'flour', 'contains gluten',
    'barley', 'ear of wheat',
  ],
  tr: [
    'ekmeğin yapıldığı', 'sarı başaklar', 'ekmek unu', 'glüten hassasiyeti', 'çölyak',
    'çölyak hastasıyım', 'glütene dokunuyorum', 'köy ekmeği', 'bulgur', 'tahıllı ekmek',
    'tarladaki sarı bitki', 'ziraat', 'fırın ürünleri', 'bereket', 'yulaf', 'buğday', 'başak',
    'tahıl', 'gluten', 'gluten içerir', 'hububat', 'ekin', 'tarım', 'çiftçi', 'hasat', 'tarla',
    'un', 'arpa', 'alerjen tahıl', 'tam buğday',
  ],
};
