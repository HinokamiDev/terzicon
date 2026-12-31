import { ellipse, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Panda', tr: 'Panda' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: {
    en: ['giant panda', 'bamboo', 'endangered'],
    tr: ['dev panda', 'bambu', 'nesli tehlikede'],
  },
};

/** Dark ears and drooping patches around the eyes. */
export function draw(p) {
  const patches = [ellipse(2.2, 3, 32, 7.9, 12.4), ellipse(2.2, 3, -32, 16.1, 12.4)];
  const pupils = p.simple
    ? ''
    : ellipse(-0.8, 0.8, 0, 8.4, 11.9) + ellipse(-0.8, 0.8, 0, 15.6, 11.9);
  return {
    body: [ellipse(10, 9, 0, 12, 13)],
    solid: [
      'M9.2 4.6C8.6 3 7.2 2 5.4 2C3.2 2 1.6 3.6 1.6 5.8C1.6 7.4 2.4 8.8 3.8 9.4C5 7.2 6.8 5.4 9.2 4.6z',
      'M14.8 4.6C15.4 3 16.8 2 18.6 2C20.8 2 22.4 3.6 22.4 5.8C22.4 7.4 21.6 8.8 20.2 9.4C19 7.2 17.2 5.4 14.8 4.6z',
    ],
    dots: [
      patches.join('') + pupils,
      path(
        [
          [10, 15.4],
          [14, 15.4],
          [12, 18],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'giant panda', 'panda face', 'bamboo', 'black and white bear', 'wildlife', 'zoo', 'endangered',
    'cute bear', 'conservation', 'china bear', 'panda bear', 'dark eye patches', 'eats bamboo',
    'baby panda', 'save the animals', 'black ears white face', 'black and white face',
    'chews bamboo', 'china symbol animal', 'chubby bear', 'sleepy eyes', 'tired eyes',
    'rolls around', 'protected animal',
  ],
  tr: [
    'panda', 'panda yüzü', 'bambu yiyen', 'siyah beyaz ayı', 'dev panda', 'yavru panda',
    'sevimli ayı', 'çin ayısı', 'hayvanat bahçesi', 'yaban hayatı', 'nesli tehlikede',
    'doğa koruma', 'gözleri halkalı', 'tembel ayı görünümlü', 'panda kafası', 'kara gözlü ayı',
    'bambu ormanı', 'peluş panda', 'nesli tükenen hayvan', 'siyah kulaklı beyaz yüz',
    'göz çevresi siyah', 'çin', 'tombul siyah beyaz', 'uykusuz göz altı', 'oturup bambu kemiren',
    'pandalar', 'hayvanları koruma', 'miskin', 'göz altı morluğu', 'yuvarlanan tombul ayı',
    'çinin sembolü hayvan',
  ],
};
