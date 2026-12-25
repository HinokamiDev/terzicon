import { capInset, circle, line, path, round } from '#draw';

export const about = {
  name: { en: 'Family', tr: 'Aile' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['parent and child', 'parents', 'family friendly', 'kids', 'parental control'],
    tr: ['çocuklu aile', 'anne baba', 'ebeveyn', 'çocukla', 'ebeveyn denetimi'],
  },
  aliases: { sfSymbols: ['figure.2.and.child.holdinghands'] },
};

export function draw(p) {
  return {
    body: [
      circle(7.8, 6.2, 4.2),
      path(
        [
          [2, 22, 0.5],
          [2, 12.4, { radius: 5 }],
          [13.6, 12.4, { radius: 5 }],
          [13.6, 22, 0.5],
        ],
        p,
      ),
      circle(18.6, 13, 2.9),
    ],
    lines: [
      line(
        [
          [16, 22 - capInset(p)],
          [16, 18.4, { radius: 2.4 }],
          [21.2, 18.4, { radius: 2.4 }],
          [21.2, 22 - capInset(p)],
        ].map(([x, y, o], i) => (i % 3 ? [x, y, o] : [x, round(y)])),
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mom dad and kids', 'mum and dad', 'mother father child', 'household', 'relatives',
    'travelling with kids', 'family holiday', 'suitable for children', 'is it kid friendly',
    'family room', 'family ticket', 'family plan', 'family account', 'family discount',
    'add family member', 'share with family', 'adults and children', 'loved ones',
    'protect my child', 'child safety', 'guardian', 'people holding hands',
  ],
  tr: [
    'ailece gitmek istiyorum', 'çocuklarla tatil', 'çocuklarla gelebilir miyim',
    'çocuklara uygun mu', 'çoluk çocuk', 'ev halkı', 'hane', 'akraba', 'anne baba ve çocuk',
    'el ele tutuşan kişiler', 'büyük ve küçük insan', 'aile odası', 'aile bileti', 'aile paketi',
    'aile üyeliği', 'aile hesabı', 'aile indirimi', 'aile hekimliği', 'çekirdek aile', 'velayet',
    'ebeveynler için', 'çocuk ve ebeveyn', 'veli', 'çocuğumu koru', 'çocuk kilidi', 'ailemi ekle',
    'ailemle paylaş',
  ],
};
