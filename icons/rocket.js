import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Rocket', tr: 'Roket' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['launch', 'quick start', 'startup', 'boost', 'deploy'],
    tr: ['hızlı başlangıç', 'yayına al', 'lansman', 'fırlat', 'girişim'],
  },
};

export function draw(p) {
  return {
    body: ['M12 1.8C15.6 4.4 17 8 17 12V17H7V12C7 8 8.4 4.4 12 1.8z'],
    dots: [circle(12, 9.8, p.simple ? 2 : 1.8)],
    solid: [
      'M7.6 10.8L3.4 14.8C3.1 15.1 3 15.4 3 15.8V20L7.6 17.3z',
      'M16.4 10.8L20.6 14.8C20.9 15.1 21 15.4 21 15.8V20L16.4 17.3z',
    ],
    lines: [`M12 19V${round(22 - capInset(p))}M9 19V20M15 19V20`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'grow my business', 'lets begin', 'go live', 'publish the site', 'new product launch',
    'flies to the moon', 'space shuttle', 'take off', 'start for free', 'boost my sales',
    'very fast', 'rocket', 'launch', 'spaceship', 'space', 'deploy', 'ship it', 'release',
    'startup', 'boost', 'get started', 'liftoff', 'speed up', 'growth',
  ],
  tr: [
    'hemen kurmak istiyorum', 'bir an önce başlayalım', 'işimi büyütmek istiyorum',
    'satışlarımı uçur', 'siteyi yayınla', 'yeni ürün çıktı', 'ürün tanıtımı', 'göğe fırlayan',
    'aya giden', 'ateş çıkaran araç', 'turbo', 'start up', 'hızlı teslim', 'ücretsiz başla',
    'öne çıkar', 'uçuşa hazır', 'roket', 'füze', 'uzay aracı', 'uzaya fırlatma', 'fırlat',
    'yayına al', 'canlıya al', 'hızlandır', 'girişim', 'yeni başlangıç', 'büyüme',
    'performans artışı', 'uçuşa geç', 'uzay', 'hemen başla', 'lansman',
  ],
};
