import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Bath', tr: 'Banyo' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'baby', 'home'],
  words: {
    en: ['bathtub', 'bathroom', 'shower'],
    tr: ['küvet', 'banyo ve sağlık', 'duş', 'yıkama'],
  },
  aliases: { sfSymbols: ['bathtub'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 11.6, 0.4],
          [22, 11.6, 0.4],
          [22, 20.2, { radius: 6 }],
          [2, 20.2, { radius: 6 }],
        ],
        p,
      ),
    ],
    lines: [
      `M4.4 11.8V5.4A${round(3.4 - half)} ${round(3.4 - half)} 0 0 1 ${round(4.4 + 2 * (3.4 - half))} 5.4V7`,
      `M6.6 20V${p.roundCaps ? 21 : 22}M17.4 20V${p.roundCaps ? 21 : 22}`,
    ],
    solid: [circle(14.4, 7.4, 1.7), circle(18.4, 4.2, 1.4)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bath', 'bathtub', 'bathroom', 'shower', 'tub', 'bathing', 'wash', 'baby bath', 'bath time',
    'bath products', 'soak', 'get clean', 'wash the baby', 'relax in hot water', 'bubbles',
    'soap and shampoo', 'clawfoot tub', 'washroom', 'hot soak', 'freshen up', 'ensuite', 'scrub up',
    'evening wash',
  ],
  tr: [
    'banyo', 'küvet', 'duş', 'yıkama', 'yıkanmak', 'bebek banyosu', 'banyo küveti',
    'banyo ürünleri', 'banyo ve sağlık', 'banyo yapmak', 'köpüklü küvet', 'spa', 'tuvalet ve banyo',
    'suya sokmak', 'duş alma', 'banyolu oda', 'kirlendim', 'bebeği nasıl yıkarım', 'sıcak suya gir',
    'hamam', 'yunak', 'yunmak', 'köpük keyfi', 'şampuan sabun', 'ayaklı küvet', 'akşam yıkanması',
    'suyla rahatlama', 'leğen', 'gusülhane', 'bebeği yıka',
  ],
};
