import { line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Early return', tr: 'Erken iade' },
  topic: 'Time and documents',
  sectors: ['automotive', 'travel', 'finance'],
  words: {
    en: ['return early', 'bring it back early', 'shorten the booking'],
    tr: ['erken teslim', 'erken getirme', 'rezervasyonu kısalt'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const top = 2 + (p.roundCaps ? half : 0);
  return {
    body: [
      path(
        [
          [2.5, 4],
          [21.5, 4],
          [21.5, 10.4, 0],
          [2.5, 10.4, 0],
        ],
        p,
      ),
    ],
    lines: [
      path(rect(2.5 + half, 4 + half, 19 - p.weight, 18 - p.weight), p),
      `M7.5 ${top}V${p.roundCaps ? 4.6 : 5}M16.5 ${top}V${p.roundCaps ? 4.6 : 5}`,
      'M16.4 16.2H8.4',
      line(
        [
          [11, 13.2],
          [8, 16.2],
          [11, 19.2],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.2, tintOutline: (shape) => [shape.lines[0]] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ending the rental early', 'leave before the date', 'calendar with a back arrow',
    'refund for unused days', 'check out early', 'change return date', 'back before the date',
    'previous date', 'move the date back',
  ],
  tr: [
    'erken getirirsem', 'kalan günler iade edilir mi', 'erken bırakmak', 'tarihi öne al',
    'erken çıkış', 'gününden önce iade', 'kullanılmayan gün', 'dönüş tarihini değiştir',
    'takvimde geri', 'planım değişti erken dönüyorum', 'kiralamayı kısalt',
  ],
};
