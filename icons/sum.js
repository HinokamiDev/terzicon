import { evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Sum', tr: 'Toplam' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['total', 'sigma', 'formula', 'add up'],
    tr: ['toplama işlemi', 'genel toplam', 'formül'],
  },
  aliases: { sfSymbols: ['sum'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [18.6 - p.weight / 2, 7.4],
          [18.6 - p.weight / 2, 2.6 + p.weight / 2],
          [5.2 + p.weight / 2, 2.6 + p.weight / 2],
          [13, 12],
          [5.2 + p.weight / 2, 21.4 - p.weight / 2],
          [18.6 - p.weight / 2, 21.4 - p.weight / 2],
          [18.6 - p.weight / 2, 16.6],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'summation', 'sum up', 'autosum', 'add them all', 'column total', 'grand total', 'subtotal',
    'greek letter', 'sideways m', 'maths symbol', 'how much altogether', 'add numbers', 'total row',
    'sum function', 'aggregate', 'running total', 'sum of values', 'calculate total',
    'insert formula', 'the whole amount',
  ],
  tr: [
    'toplamı al', 'toplama', 'hepsini topla', 'sütun toplamı', 'toplam al', 'otomatik toplam',
    'sigma işareti', 'yunan harfi', 'yan yatmış m', 'matematik sembolü', 'toplam kaç ediyor',
    'hepsi ne kadar etti', 'rakamları üst üste koy', 'yekun', 'genel yekun', 'ara toplam',
    'kümülatif', 'tüm değerlerin toplamı', 'sum fonksiyonu', 'excel toplama', 'hesap dökümü sonu',
    'toplam satırı', 'topluca kaç oldu', 'sayıları toplamak istiyorum', 'matematik formülü ekle',
    'icmal',
  ],
};
