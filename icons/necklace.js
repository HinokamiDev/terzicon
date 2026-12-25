import { HEART, capInset, movePath, round } from '#draw';

export const about = {
  name: { en: 'Necklace', tr: 'Kolye' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['jewellery', 'jewelry', 'pendant', 'chain'],
    tr: ['takı', 'mücevher', 'zincir', 'madalyon'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M4 ${round(2 + capInset(p))}C4 9.4 7.8 12.6 12 12.6S20 9.4 20 ${round(2 + capInset(p))}`,
    ],
    body: [movePath(HEART, 5.6, 10.8, 0.533)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'necklaces', 'neck chain', 'pendant necklace', 'chain with a charm', 'pearl necklace',
    'gold necklace', 'silver necklace', 'diamond necklace', 'choker', 'locket', 'name necklace',
    'worn around the neck', 'string of beads', 'jeweller', 'gift jewellery', 'anniversary present',
    'neckpiece', 'fine chain', 'something for my neck',
  ],
  tr: [
    'kolye modelleri', 'gerdanlık', 'boyna takılan takı', 'boyun zinciri', 'zincir kolye',
    'uçlu kolye', 'harfli kolye', 'inci kolye', 'altın kolye', 'gümüş kolye', 'pırlanta kolye',
    'boynuma ne takayım', 'hediye takı', 'boncuk dizisi', 'ucunda taş sallanan zincir',
    'gerdan süsü', 'madalyonlu', 'tasma kolye', 'kuyumcu', 'kuyumculuk', 'bayan aksesuarı',
    'yıl dönümü hediyesi', 'isimli kolye', 'ince zincir', 'göğse sarkan süs',
  ],
};
