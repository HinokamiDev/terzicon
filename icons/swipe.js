import { line, movePath, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Swipe', tr: 'Kaydırma hareketi' },
  topic: 'Search and navigation',
  sectors: ['software', 'electronics'],
  words: {
    en: ['swiping', 'slide finger', 'swipe gesture'],
    tr: ['parmakla kaydır', 'yana kaydır', 'kaydırma'],
  },
};

// The hand of the touch icon.
const HAND =
  'M9 14.4V7.6A2.1 2.1 0 0 1 13.2 7.6V11.6L18.2 12.6A2.6 2.6 0 0 1 20.2 15.5L19.4 19.5A3.1 3.1 0 0 1 16.4 22H11.7A4.2 4.2 0 0 1 8.4 20.4L4.2 15.6A1.9 1.9 0 0 1 7 13z';

export function draw(p) {
  const x = round(2 + tipInset(p));
  return {
    body: [movePath(HAND, 0.9, 0)],
    lines: [
      `M${x + 0.4} 6.4H7M${round(23.6 - x)} 6.4H17`,
      ...[(n) => n, (n) => 24 - n].map((flip) =>
        line(
          [
            [round(flip(x + 2.6)), 3.8],
            [round(flip(x)), 6.4],
            [round(flip(x + 2.6)), 9],
          ],
          noRadius(p),
        ),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swipe to see more', 'swipe the photos', 'swipe to unlock', 'slide to the side', 'flick',
    'next picture gesture', 'scroll sideways', 'finger with two arrows', 'swipe through cards',
    'horizontal swipe', 'move finger left or right', 'swipe to delete', 'touch and slide',
    'slide to answer', 'browse with your thumb', 'how to see next photo', 'push it sideways',
    'swipe left or right', 'like on tinder', 'brush the screen', 'touchscreen gesture',
    'skip the story', 'finger moving across', 'swipe up for more', 'flick through',
    'slide card away', 'hand gesture sideways',
  ],
  tr: [
    'kaydırarak bak', 'parmağını kaydır', 'fotoğrafları kaydır', 'yana doğru kaydır',
    'kaydırınca silinir', 'kaydırarak aç', 'sıradaki resme geç', 'sağa sola kaydır',
    'iki oklu parmak', 'ekranda parmak gezdir', 'devamı için kaydır', 'kartları kaydır',
    'yatay kaydırma', 'dokunup sürükle', 'kaydırarak cevapla', 'parmakla geçiş', 'başparmakla gez',
    'bu ekran kaymıyor', 'öbür fotoğrafa nasıl geçilir', 'tinder gibi kaydırma', 'ekranı süpür',
    'svayp', 'sıyır geç', 'parmak ucuyla itmek', 'yana it', 'hikayeyi geç',
    'dokunmatik ekran hareketi', 'el işareti sağ sol', 'kilit ekranını kaydır', 'çek bırak',
    'çevirmek için kaydır', 'kaydırmalı galeri',
  ],
};
