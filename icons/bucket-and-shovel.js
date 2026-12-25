import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Bucket and shovel', tr: 'Kova ve kürek' },
  topic: 'Baby and kids',
  sectors: ['baby', 'travel'],
  words: {
    en: ['bucket and spade', 'sand toys', 'beach toy', 'sandcastle'],
    tr: ['kum oyuncağı', 'plaj oyuncağı', 'kumdan kale'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 10],
          [14.6, 10],
          [13, 22],
          [3.6, 22],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [
      'M3 10A5.3 5.3 0 0 1 13.6 10',
      `M19 3V13.6M${round(16.4 + capInset(p))} ${round(2 + p.weight / 2)}H${round(21.6 - capInset(p))}`,
    ],
    solid: [
      path(
        [
          [16.4, 13],
          [21.6, 13],
          [21.6, 18.6],
          [19, 22],
          [16.4, 18.6],
        ],
        evenRadius(p, 1.2),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pail and shovel', 'sand bucket', 'beach bucket', 'build a sandcastle', 'digging in sand',
    'sandpit', 'sandbox toys', 'seaside toys', 'little spade', 'beach set for kids', 'summer toys',
    'kids at the beach', 'sand play', 'bucket with handle', 'toy shovel', 'rake and pail',
    'sand moulds', 'holiday toys', 'shore play', 'dig and fill',
  ],
  tr: [
    'kova kürek', 'kumda oynamak', 'sahil oyuncağı', 'çocuk kovası', 'küçük kürek',
    'kumdan kale yapmak', 'plajda çocuk için', 'kum havuzu', 'deniz oyuncakları', 'kum kalıbı',
    'kazma oyunu', 'saplı küçük kova', 'yazlık oyuncak', 'kumsalda eğlence', 'bebek deniz seti',
    'tırmıklı plaj seti', 'kum seti', 'tatil oyuncağı', 'çocuk plajda oynasın',
    'anaokulu kum oyunu', 'kova ve tırmık', 'kumu kazmak', 'sahilde kale', 'bahçe kum oyunu',
    'deniz malzemeleri çocuk', 'kum oyun seti',
  ],
};
