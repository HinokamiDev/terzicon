import { evenRadius, line, noRadius, path, rect, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Spacing', tr: 'Boşluk' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['gap', 'distance between', 'whitespace'],
    tr: ['ara mesafe', 'aralık', 'iki öğe arası'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1);
  const a = round(6.6 + tipInset(p));
  const b = round(24 - a);
  const head = (x, open) =>
    line(
      [
        [open, 9.6],
        [x, 12],
        [open, 14.4],
      ],
      noRadius(p),
    );
  return {
    // Two boxes and the distance between them.
    solid: [path(rect(2, 5.6, 3.3, 12.8), soft), path(rect(18.7, 5.6, 3.3, 12.8), soft)],
    lines: [`M${a} 12H${b}`, head(a, round(a + 2.4)), head(b, round(b - 2.4))],
  };
}

export const options = { accent: 'rest', maxWeight: 1.7 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'space between items', 'gap between boxes', 'horizontal gap', 'add space', 'more room between',
    'even spacing', 'distribute evenly', 'spacing scale', 'margin', 'gutter', 'measure the gap',
    'too close together', 'item gap', 'column gap', 'auto layout gap', 'padding', 'let it breathe',
    'elements are cramped', 'things are glued together', 'eight pixel grid', 'breathing room',
    'push them apart', 'uneven gaps', 'space evenly', 'spread items out', 'roomy layout',
    'two bars with space between',
  ],
  tr: [
    'öğeler arası boşluk', 'kutular arası mesafe', 'yatay boşluk', 'boşluk ekle', 'arasını aç',
    'eşit aralık', 'eşit dağıt', 'çok yakın duruyor', 'boşluğu ölç', 'kenar boşluğu', 'sütun arası',
    'iki kutu arası ölçü', 'mesafe ayarı', 'aralarını daralt', 'boşluk ölçüsü', 'dip dibe durmuş',
    'nefes alsın tasarım', 'iki çubuk arasında ok', 'boşluk bırak', 'spasing',
    'aralarına mesafe koy', 'tasarım çok sıkışık', 'elemanlar yapışmış', 'biraz daha uzak dursun',
    'ferah yerleşim', 'sekiz piksel boşluk', 'öğelerin arası eşit değil', 'araya hava girsin',
  ],
};
