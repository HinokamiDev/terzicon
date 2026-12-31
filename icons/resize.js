import { evenRadius, line, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Resize', tr: 'Boyutlandır' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['scale', 'change size', 'scale up', 'enlarge'],
    tr: ['ölçekle', 'boyut değiştir', 'büyüt', 'yeniden boyutlandır'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = round(2 + half);
  const b = round(22 - half);
  const soft = evenRadius(p, 1.6);
  return {
    // The small box grows into the big one. The arrowhead is a corner of the big box.
    body: [path(rect(2, 13, 9, 9), soft)],
    lines: [
      line(
        [
          [a, 9],
          [a, a],
          [9, a],
        ],
        soft,
      ),
      line(
        [
          [15, b],
          [b, b],
          [b, 15],
        ],
        soft,
      ),
      line(
        [
          [14, a],
          [b, a],
          [b, 10],
        ],
        noRadius(p),
      ),
      `M12.4 11.6L${round(b - half * 0.4)} ${round(a + half * 0.4)}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'make it bigger', 'make it smaller', 'resize image', 'resize window', 'drag the corner',
    'scale tool', 'change dimensions', 'change image size', 'stretch', 'fit to size',
    'from small to large', 'bigger picture', 'size too small', 'image dimensions', 'scale object',
    'adjust size', 'grow the box', 'upscale', 'make smaller', 'make bigger', 'diagonal arrows',
    'shrink photo', 'expand window', 'width and height', 'two way diagonal arrow',
    'pull to enlarge', 'reduce the size',
  ],
  tr: [
    'boyutu değiştir', 'boyutunu ayarla', 'daha büyük yap', 'küçült', 'resmi büyüt', 'resmi küçült',
    'pencereyi büyüt', 'köşesinden çek', 'ölçek aracı', 'görsel boyutu', 'çok küçük kaldı',
    'alana sığdır', 'küçükten büyüğe', 'ebat değiştir', 'ölçüyü değiştir', 'kutuyu büyüt',
    'fotoğraf boyutlandırma', 'köşesinden çekip büyüt', 'küçültmek', 'büyütmek', 'köşeden sürükle',
    'çapraz çift ok', 'eni boyu değiştir', 'fotoğrafı küçült', 'yeni ölçü gir', 'ölçüsünü ayarla',
    'iki yöne ok', 'köşelerden büyütmek', 'çekip uzatmak', 'ekrana göre ölçekle',
  ],
};
