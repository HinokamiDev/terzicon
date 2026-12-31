import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Less than', tr: 'Küçüktür' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['less than sign', 'smaller than', 'fewer than', 'lower than'],
    tr: ['küçüktür işareti', 'daha küçük', 'küçük işareti', 'daha düşük'],
  },
};

export function draw(p) {
  // Wider than it is tall, unlike a chevron.
  const tip = round(3.4 + p.weight * (p.roundCaps ? 0.5 : 1.1));
  const end = round(20 - p.weight * (p.roundCaps ? 0.5 : 0.2));
  return {
    lines: [
      line(
        [
          [end, 5.4],
          [tip, 12],
          [end, 18.6],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'is less than', 'math comparison', 'below this value', 'inequality sign', 'maximum price',
    'open side on the right', 'compare numbers', 'under a limit', 'at most', 'cheaper than',
    'comparison sign', 'under this price', 'not enough', 'sign pointing left',
    'smaller number first', 'smaller one on left', 'opens to the right', 'filter under',
    'maximum value', 'fewer', 'younger than', 'condition if smaller', 'left angle bracket',
    'html opening bracket', 'lower price',
  ],
  tr: [
    'şu değerin altında', 'sayı karşılaştırma', 'eşitsizlik işareti', 'soldaki daha küçük',
    'sola bakan işaret', 'sınırın altında', 'den küçük', 'fiyatı şundan düşük', 'en fazla',
    'matematikte küçüktür', 'ondan az', 'şundan ucuz', 'küçükten büyüğe', 'az olan',
    'altında kalan', 'büyük değil küçük', 'sola dönük ok ucu', 'ağzı sağa açık', 'filtre az olan',
    'altında olanlar', 'fiyat üst sınırı', 'kaç liradan az', 'sayı küçükse', 'koşul küçükse',
    'sola bakan tek açı', 'daha ucuz', 'maksimum değer', 'html etiketi açma', 'daha az',
  ],
};
