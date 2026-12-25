import { mirrorPath } from '#draw';

export const about = {
  name: { en: 'Spa', tr: 'Spa' },
  topic: 'Health',
  sectors: ['cosmetics', 'travel', 'health'],
  words: {
    en: ['lotus flower', 'wellness', 'massage', 'relax'],
    tr: ['lotus çiçeği', 'masaj', 'rahatlama', 'doğal içerik'],
  },
};

export function draw() {
  return {
    body: [
      'M12 2.6C15.6 6 16 10.6 12 15.2C8 10.6 8.4 6 12 2.6z',
      'M2 9.6C7 9.8 10.4 13 11.4 20.6C5.6 20.6 2 16.6 2 9.6z',
      mirrorPath('M2 9.6C7 9.8 10.4 13 11.4 20.6C5.6 20.6 2 16.6 2 9.6z'),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'water lily', 'lotus flower', 'calm', 'peace', 'meditation', 'wellness', 'purity',
    'mindfulness', 'i need to unwind', 'stress relief', 'flower that floats', 'day spa', 'sauna',
    'hammam', 'hot springs', 'aromatherapy', 'pamper yourself', 'self care', 'book a massage',
    'jacuzzi',
  ],
  tr: [
    'nilüfer', 'lotus', 'lotus çiçeği', 'su çiçeği', 'huzur', 'sakinlik', 'meditasyon', 'yoga',
    'spa', 'arınma', 'pembe çiçek', 'budizm', 'zen', 'masaj salonu', 'ruh dinginliği',
    'çok yoruldum dinlenmek istiyorum', 'stres atmak', 'kafa dinlemek', 'suda açan çiçek',
    'yaprakları açık su çiçeği', 'kese köpük', 'hamam', 'türk hamamı', 'kaplıca', 'termal otel',
    'masöz', 'aromaterapi', 'spa randevusu', 'bali masajı', 'jakuzi',
  ],
};
