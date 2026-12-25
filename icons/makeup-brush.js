import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Makeup brush', tr: 'Makyaj fırçası' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['powder brush', 'blusher brush', 'cosmetic brush'],
    tr: ['pudra fırçası', 'allık fırçası', 'fondöten fırçası'],
  },
};

export function draw(p) {
  return {
    body: [
      'M9 10.2C5.6 7.6 7 2 12 2S18.4 7.6 15 10.2z',
      path(
        [
          [10.2, 14.4, 0],
          [13.8, 14.4, 0],
          [13.4, 22],
          [10.6, 22],
        ],
        evenRadius(p, 1),
      ),
    ],
    solid: [path(rect(8.6, 10.6, 6.8, 3.4), evenRadius(p, 0.7))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cosmetics brush', 'blush brush', 'eyeshadow brush', 'foundation brush', 'brush set',
    'fluffy brush', 'soft bristles with handle', 'apply powder', 'makeup artist', 'book a makeover',
    'beauty salon makeup', 'kabuki brush', 'contour brush', 'concealer brush', 'bridal makeup',
    'getting ready', 'makeup tool', 'brush cleaner', 'makeup lesson',
  ],
  tr: [
    'fırça makyaj', 'allık sürme fırçası', 'far fırçası', 'kontür fırçası', 'fırça seti',
    'kabarık uçlu fırça', 'yumuşak tüylü sap', 'pudra sürmek', 'yüze pudra', 'makyaj yapmak',
    'makyaj hizmeti', 'makyöz', 'güzellik salonu makyaj', 'gelin makyajı randevusu',
    'makyaj artisti', 'kozmetik fırçası', 'dudak fırçası', 'kapatıcı fırçası',
    'makyaj uygulama aleti', 'fırça temizleme', 'tüylü fırça', 'yelpaze fırça', 'kabuki fırça',
    'makyaj dersi', 'makyaj aksesuarı', 'süslenme',
  ],
};
