import { rotatePath } from '#draw';

export const about = {
  name: { en: 'Lemon', tr: 'Limon' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['citrus', 'sour', 'lemonade'], tr: ['narenciye', 'ekşi', 'limonata', 'limonlu'] },
};

export function draw(p) {
  return {
    body: [
      rotatePath(
        'M12 1.4C13.2 1.4 13.6 3 14.8 3.8C18.2 6 19.6 8.8 19.6 12C19.6 15.2 18.2 18 14.8 20.2C13.6 21 13.2 22.6 12 22.6C10.8 22.6 10.4 21 9.2 20.2C5.8 18 4.4 15.2 4.4 12C4.4 8.8 5.8 6 9.2 3.8C10.4 3 10.8 1.4 12 1.4z',
        45,
      ),
    ],
    ...(p.simple ? null : { details: ['M9 13.4C8.6 11.4 9.4 9.4 11.4 8.4'] }),
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'squeeze on fish', 'yellow sour fruit', 'makes your face pucker', 'lemon slice',
    'fresh squeezed', 'lemon tea', 'lemon flavour', 'refreshing drink', 'good for a cold', 'acidic',
    'half a lemon', 'lemon scented', 'lemon', 'citrus', 'sour', 'lemonade', 'yellow fruit',
    'vitamin c', 'lemon juice', 'fruit', 'zest', 'tangy', 'fresh', 'citrus scent',
  ],
  tr: [
    'ağzımı buruşturdu', 'yüzünü ekşiten meyve', 'balığa sıkılan', 'çaya limon', 'sarı ekşi meyve',
    'soğuk algınlığına iyi gelen', 'limonlu soda', 'kolonya kokusu', 'narenciye reyonu',
    'misket limonu', 'taze sıkılmış', 'yarım limon', 'ferahlatıcı içecek', 'limonlu kek', 'limon',
    'sarı meyve', 'ekşi', 'narenciye', 'turunçgil', 'c vitamini', 'limonata', 'limon suyu',
    'ekşi tat', 'manav', 'limon dilimi', 'limon kokusu', 'ferah', 'oval sarı', 'salataya sıkmak',
    'lime',
  ],
};
