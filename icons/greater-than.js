import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Greater than', tr: 'Büyüktür' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['greater than sign', 'more than', 'bigger than', 'larger than'],
    tr: ['büyüktür işareti', 'daha büyük', 'büyük işareti', 'fazlası'],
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
          [round(24 - end), 5.4],
          [round(24 - tip), 12],
          [round(24 - end), 18.6],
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
    'is greater than', 'math comparison', 'above this value', 'inequality', 'minimum price',
    'open side on the left', 'crocodile mouth', 'compare two numbers', 'higher than', 'at least',
    'exceeds', 'comparison operator', 'over a limit', 'price above', 'sign pointing right',
    'bigger number first', 'opens to the left', 'filter over', 'minimum value', 'greater',
    'older than', 'condition if greater', 'right angle bracket', 'html closing bracket',
    'more expensive than',
  ],
  tr: [
    'daha fazla', 'şu değerin üstünde', 'sayıları karşılaştır', 'eşitsizlik', 'soldaki daha büyük',
    'timsah ağzı', 'büyük mü küçük mü', 'sağa bakan işaret', 'karşılaştırma işareti',
    'sınırın üstünde', 'den büyük', 'fiyatı şundan yüksek', 'en az', 'matematikte büyüktür',
    'ondan fazla', 'küçük değil büyük', 'sağa açılı ok ucu', 'ağzı sola açık', 'filtre fazla olan',
    'değeri aşan', 'üstünde olanlar', 'fiyat alt sınırı', 'kaç liradan fazla', 'sayı büyükse',
    'koşul büyükse', 'sağa bakan tek açı', 'daha yüksek', 'minimum değer', 'kuş gagası gibi işaret',
  ],
};
