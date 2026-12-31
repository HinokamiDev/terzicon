import { capInset, mirrorPath, round } from '#draw';

export const about = {
  name: { en: 'Tulip', tr: 'Lale' },
  topic: 'Weather and nature',
  sectors: ['home', 'cosmetics'],
  words: {
    en: ['tulips', 'spring flower', 'bulb flower', 'ottoman tulip'],
    tr: ['laleler', 'bahar çiçeği', 'soğanlı çiçek', 'lale festivali'],
  },
};

/** Slim cup with a waist and pointed petals, the way tulips stand on old Ottoman tiles. */
export function draw(p) {
  // The leaves of small drawings meet the stem at a wide angle, which leaves no thin wedge of light.
  const leaf = p.simple
    ? 'M12 22C6.8 21.8 4 18.4 3.6 12.6C7.2 13.8 7.6 18.4 12 18.6z'
    : 'M12 22C6.8 21.8 4 18.4 3.6 12.6C7.8 13.8 11 17 12 22z';
  // Small drawings have a wider cup, and the notches between its petals are round.
  const cup = p.simple
    ? 'M12 15C7.8 15 5.4 12.4 5.7 8.8C5.9 6.4 6.3 4.4 5.4 1.8C7 2 8 2.8 8.7 3.9C9.2 4.7 9.9 4.7 10.4 3.9C10.8 3.1 11.4 2.3 12 1.8C12.6 2.3 13.2 3.1 13.6 3.9C14.1 4.7 14.8 4.7 15.3 3.9C16 2.8 17 2 18.6 1.8C17.7 4.4 18.1 6.4 18.3 8.8C18.6 12.4 16.2 15 12 15z'
    : 'M12 14.4C8.2 14.4 6.2 12 6.5 8.8C6.7 6.6 7.2 4.6 6.2 1.8C8.4 2.4 9.8 3.6 10.6 5.2C10.9 4 11.4 2.8 12 1.8C12.6 2.8 13.1 4 13.4 5.2C14.2 3.6 15.6 2.4 17.8 1.8C16.8 4.6 17.3 6.6 17.5 8.8C17.8 12 15.8 14.4 12 14.4z';
  return {
    body: [cup],
    lines: [`M12 14V${round(22 - capInset(p))}`],
    solid: [leaf, mirrorPath(leaf)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'red tulip', 'tulip festival', 'tulip bulb', 'tulip field', 'garden flower', 'blossom', 'bloom',
    'springtime', 'dutch flower', 'flower with a stem', 'cut flower', 'istanbul flower',
    'pointed petals', 'flower from holland', 'plant bulbs', 'turkish tile flower', 'holland flower',
    'amsterdam', 'cup shaped flower', 'spring bloom', 'grows from a bulb', 'keukenhof',
    'single stem flower', 'closed petals', 'ottoman flower',
  ],
  tr: [
    'lale', 'kırmızı lale', 'lale soğanı', 'lale bahçesi', 'lale tarlası', 'saplı çiçek',
    'bahçe çiçeği', 'ilkbahar', 'bahar geldi', 'lale devri', 'hollanda çiçeği', 'istanbul lalesi',
    'emirgan', 'çini deseni', 'kesme çiçek', 'buket lale', 'sivri yapraklı çiçek', 'osmanlı lalesi',
    'osmanlı çiçeği', 'istanbul nisan ayı', 'emirgan korusu', 'kadeh gibi çiçek',
    'kapalı yapraklı çiçek', 'çini motifi', 'uzun saplı tek çiçek', 'soğanı dikilen',
    'baharda açan', 'kadeh biçimli bahar çiçeği', 'kırmızı bahar çiçeği', 'keukenhof',
  ],
};
