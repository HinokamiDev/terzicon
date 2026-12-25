import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Wavy arrow', tr: 'Dalgalı ok' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['squiggly arrow', 'curvy arrow', 'swirly arrow'],
    tr: ['kıvrımlı ok', 'yılan ok', 'eğri ok'],
  },
};

// The wave settles before the head, so that the two do not touch at small sizes.
export function draw(p) {
  const tip = round(22 - tipInset(p));
  return {
    lines: [
      `M${round(2 + capInset(p))} 14.8C3.4 11 4.2 8.6 5.8 8.6C8.2 8.6 7.8 15.4 10.6 15.4C12.8 15.4 12.2 12 15 12H${round(tip - 0.4)}`,
      line(
        [
          [tip - 5, 7],
          [tip, 12],
          [tip - 5, 17],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3, mirrorInRtl: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wavy arrow', 'squiggly arrow', 'curvy arrow', 'swirly arrow', 'arrow with waves',
    'hand drawn arrow', 'wiggly line with arrow', 'zigzag arrow', 'not a straight path',
    'winding way', 'indirect route', 'look here arrow', 'snake arrow', 'flexible flow',
    'playful arrow', 'fluctuating', 'doodle arrow', 'sketchy arrow', 'arrow like a worm',
    's shaped arrow', 'customer journey', 'meandering', 'bendy road', 'arrow like a river',
    'scribbled arrow', 'wobbly arrow', 'not direct', 'serpentine',
  ],
  tr: [
    'dalgalı ok', 'kıvrımlı ok', 'yılan gibi ok', 'eğri büğrü ok', 'dalgalı çizgi ucunda ok',
    'zikzak ok', 'el çizimi ok', 'dolambaçlı yol', 'dolaylı yol', 'inişli çıkışlı',
    'şuraya bak oku', 'düz gitmeyen ok', 'kıvrıla kıvrıla ilerle', 'esnek akış',
    'sağa kıvrılan çizgi', 'dalgalanarak ilerle', 'yol dümdüz değil', 'sağa sola sallanan ok',
    'solucan gibi ok', 'dere gibi akan ok', 'karalama ok', 'kalemle çizilmiş ok', 'eğlenceli ok',
    'dalga çizen ok', 's çizen ok', 'virajlı yol', 'yamuk ok', 'ok işareti dalgalı',
    'müşteri yolculuğu', 'serbest çizim ok', 'dolana dolana git', 'titrek ok',
  ],
};
