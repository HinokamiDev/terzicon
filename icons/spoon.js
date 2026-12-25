import { capInset, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Spoon', tr: 'Kaşık' },
  topic: 'Food and drink',
  sectors: ['home', 'food'],
  words: {
    en: ['teaspoon', 'tablespoon', 'cutlery'],
    tr: ['çay kaşığı', 'tatlı kaşığı', 'çatal bıçak takımı'],
  },
};

export function draw(p) {
  return {
    body: [ellipse(5, 4.2, 90, 12, 7)],
    lines: [`M12 12V${round(22 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spoon', 'tablespoon', 'teaspoon', 'cutlery', 'tableware', 'silverware', 'utensil', 'eat',
    'soup spoon', 'measuring spoon', 'flatware', 'kitchen tool', 'stir my tea', 'how do i eat soup',
    'next to the fork', 'tbsp', 'tsp', 'ladle', 'wooden spoon', 'scoop', 'feed the baby',
    'round end with a handle', 'dessert spoon', 'serving spoon',
  ],
  tr: [
    'kaşık', 'yemek kaşığı', 'çorba kaşığı', 'çay kaşığı', 'yemek takımı', 'sofra', 'mutfak gereci',
    'yemek ye', 'çorba iç', 'bir kaşık', 'ölçü kaşığı', 'mama kaşığı', 'servis takımı',
    'tatlı kaşığı', 'çorbayı neyle içeceğim', 'tarifte bir ölçü', 'çayı karıştıran şey',
    'sapı uzun ucu çukur', 'çatalın yanındaki', 'tahta kaşık', 'kepçe', 'servis kaşığı',
    'bebeği beslemek', 'spun', 'gümüş çatal kaşık', 'silme kaşık', 'tepeleme',
    'kaşıkla yenen tatlı', 'reçel kaşığı',
  ],
};
