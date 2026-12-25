import { circle, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Corn', tr: 'Mısır' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['sweetcorn', 'corn cob', 'maize'],
    tr: ['koçan', 'közde mısır', 'mısır unu', 'tahıl'],
  },
};

export function draw() {
  const leaf = 'M2.6 9.8C7.6 11 11.6 15.4 12 22C6.2 22 2.6 17.2 2.6 9.8z';
  return {
    body: [leaf, mirrorPath(leaf)],
    lines: ['M7.6 9.6C7.6 5.6 9.4 3 12 3S16.4 5.6 16.4 9.6'],
    solid: [
      circle(12, 6.6, 1.2),
      circle(10.8, 10.2, 1.2),
      circle(13.6, 10.2, 1.2),
      circle(12, 13.6, 1.2),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'corn', 'ear of corn', 'maize', 'corn on the cob', 'sweetcorn', 'cob', 'cornfield', 'crops',
    'grain', 'grilled corn', 'harvest corn', 'farm produce', 'gets stuck in my teeth',
    'yellow kernels', 'boiled with butter', 'husk and silk', 'peel the husk', 'corn bread',
    'corn flakes', 'animal feed', 'tall crop field', 'street corn', 'elote', 'polenta',
  ],
  tr: [
    'mısır', 'mısır koçanı', 'koçan', 'haşlanmış mısır', 'közde mısır', 'tarım ürünü mısır',
    'mısır tarlası', 'sarı taneli', 'süt mısır', 'mısırcı', 'tahıl', 'mısır hasadı',
    'glutensiz tahıl', 'taze mısır', 'sahilde satılan', 'dişe takılan', 'püsküllü sebze',
    'tane tane sarı', 'kabuğu soyulup haşlanan', 'darı', 'lazut', 'bardakta mısır',
    'konserve mısır', 'mısır ekmeği', 'mısır gevreği', 'nişasta', 'silaj', 'yem bitkisi', 'korn',
    'tarlada adam boyu',
  ],
};
