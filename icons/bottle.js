import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Bottle', tr: 'Şişe' },
  topic: 'Food and drink',
  sectors: ['home', 'food'],
  words: {
    en: ['water bottle', 'drink', 'glass bottle'],
    tr: ['su şişesi', 'içecek', 'cam şişe', 'pet şişe'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [9.4, 2],
          [14.6, 2],
          [14.6, 7, 0.8],
          [17.4, 11.2, 1.2],
          [17.4, 22],
          [6.6, 22],
          [6.6, 11.2, 1.2],
          [9.4, 7, 0.8],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M6.6 13H17.4', 'M6.6 18H17.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bottles', 'mineral water', 'drinking water', 'plastic bottle', 'bottled water', 'im thirsty',
    'refillable bottle', 'refill', 'sports bottle', 'soft drink', 'wine bottle', 'milk bottle',
    'oil bottle', 'bottle with cap', 'narrow neck', 'container for liquid', 'recycle bottles',
    'beverages', 'reusable bottle',
  ],
  tr: [
    'şişe su', 'içme suyu', 'su al', 'susadım', 'plastik şişe', 'cam kap', 'kapaklı şişe',
    'dar boyunlu', 'uzun boyunlu kap', 'matara', 'suluk', 'meşrubat', 'gazoz', 'şarap şişesi',
    'süt şişesi', 'zeytinyağı şişesi', 'kolonya şişesi', 'parfüm şişesi', 'şurup', 'şişeyi doldur',
    'tekrar doldurulabilir', 'geri dönüşüm şişesi', 'litrelik su', 'soğuk içecekler',
    'depozitolu şişe', 'damacana değil küçük su',
  ],
};
