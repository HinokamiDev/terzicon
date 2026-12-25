import { capInset, circle, evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Yoga', tr: 'Yoga' },
  topic: 'Health',
  sectors: ['books', 'health'],
  words: {
    en: ['meditation', 'mindfulness', 'calm', 'lotus pose'],
    tr: ['meditasyon', 'bağdaş kur', 'nefes egzersizi', 'zihin sağlığı'],
  },
  aliases: { sfSymbols: ['figure.yoga'] },
};

export function draw(p) {
  return {
    solid: [
      circle(12, 4.2, 2.2),
      path(
        [
          [2.6, 20],
          [9.4, 17.4, 0.4],
          [14.6, 17.4, 0.4],
          [21.4, 20],
          [20, 22],
          [4, 22],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    lines: [
      'M12 8V17',
      line(
        [
          [12, 8.4],
          [8, 10],
          [5.4 + capInset(p) * 0.2, 16],
        ],
        evenRadius(p, 1.4),
      ),
      line(
        [
          [12, 8.4],
          [16, 10],
          [18.6 - capInset(p) * 0.2, 16],
        ],
        evenRadius(p, 1.4),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'yoga class', 'yoga studio', 'cross legged person', 'sitting with eyes closed', 'breathe',
    'relax my mind', 'stress relief', 'inner peace', 'stretching', 'wellness', 'yoga mat',
    'morning yoga', 'relaxation session', 'clear my head', 'unwind', 'body and mind',
    'pilates style class', 'quiet sitting', 'join a session',
  ],
  tr: [
    'yoga dersi', 'yoga stüdyosu', 'lotus oturuşu', 'nefes al ver', 'sakinleşmek istiyorum',
    'stresten uzaklaş', 'iç huzur', 'esneme hareketleri', 'pilates benzeri ders',
    'oturup gözünü kapayan insan', 'zen', 'bacakları çapraz oturan', 'farkındalık',
    'rahatlama seansı', 'wellness programı', 'asana', 'yoga matı', 'sabah yogası', 'gevşemek',
    'ruh ve beden', 'sağlıklı yaşam seansı', 'derse katıl yoga', 'meditasyon köşesi',
    'kafamı boşaltmak', 'omurga esnetme', 'dinginlik',
  ],
};
