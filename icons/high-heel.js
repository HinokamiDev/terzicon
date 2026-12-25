import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'High heel', tr: 'Topuklu ayakkabı' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['heels', 'stiletto', 'women shoes', 'pumps'],
    tr: ['abiye ayakkabı', 'kadın ayakkabısı', 'ince topuk'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 4.4, 0.4],
          [5.8, 4, 0.4],
          [13, 13.4, 2],
          [19.6, 15, 1.2],
          [22, 18],
          [22, 20],
          [12.6, 20],
          [6.4, 12.4, 1.4],
          [5.4, 20],
          [2.8, 20],
          [3, 10],
        ],
        evenRadius(p, 1.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'high heels', 'high heeled shoe', 'court shoe', 'heeled shoe', 'pointed toe shoe',
    'kitten heel', 'platform heels', 'bridal shoes', 'wedding shoes', 'party shoes',
    'evening shoes', 'formal womens footwear', 'ladies heels', 'prom shoes',
    'dress shoes for women', 'strappy heels', 'wedge heel', 'block heel',
    'shoes that make you taller',
  ],
  tr: [
    'topuklu', 'yüksek topuk', 'ince topuklu ayakkabı', 'sivri burunlu ayakkabı', 'kalın topuklu',
    'platform topuklu', 'düğün ayakkabısı', 'gelin ayakkabısı', 'gece ayakkabısı',
    'davet ayakkabısı', 'klasik topuklu', 'topuklu modelleri', 'arkası yüksek ayakkabı',
    'boy uzun gösteren ayakkabı', 'şık bayan ayakkabı', 'mezuniyet ayakkabısı', 'ofis topuklusu',
    'rugan ayakkabı', 'bantlı topuklu', 'abiye altına ne giyilir', 'yürürken tık tık ses çıkaran',
    'iğne topuk', 'dolgu topuk', 'topuklu sandalet', 'balo ayakkabısı',
  ],
};
