import { path, rect } from '#draw';

export const about = {
  name: { en: 'Size guide', tr: 'Beden' },
  label: { en: 'Size guide', tr: 'Beden tablosu' },
  topic: 'Cart and product',
  sectors: ['fashion', 'baby'],
  words: {
    en: ['size', 'size chart', 'ruler', 'measure', 'dimensions'],
    tr: ['ölçü', 'cetvel', 'beden tablosu', 'boyut', 'beden seçin', 'beden kılavuzu'],
  },
};

export function draw(p) {
  const marks = (y) =>
    p.simple
      ? `M7 ${y}V11M12 ${y}V13M17 ${y}V11`
      : `M6 ${y}V10.3M10 ${y}V12.3M14 ${y}V10.3M18 ${y}V12.3`;
  return {
    body: [path(rect(2, 6.5, 20, 11), p)],
    details: [marks(p.roundCaps ? 7.6 : 6.5)],
    cutouts: [marks(4)], // starts above the edge, so no hairline is left when it is cut out
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: ['it does not fit', 'wrong size', 
    'size guide', 'size chart', 'size', 'ruler', 'measure', 'measurements', 'find my size',
    'sizing', 'tape measure', 'fit guide', 'what size am i', 'size table', 'will it fit me',
    'small medium or large', 'runs small', 'chest waist hips', 'fits true to size',
    'how to measure', 'which size do i need', 'too tight', 'centimetres stick', 'body measurements',
    'fit finder', 'inches',
  ],
  tr: ['üstüme olmadı', 'bedeni uymadı', 
    'beden', 'beden tablosu', 'beden rehberi', 'ölçü', 'cetvel', 'mezura', 'ölçü tablosu',
    'bedenimi bul', 'hangi beden bana olur', 'boy ölç', 'kaç numara giymeliyim', 'boyut ölçüsü',
    'çizgili cetvel', 'ölçülerim', 'numara seçimi', 'bana olur mu', 'dar gelir mi', 's mi m mi',
    'numaram kaç', 'kalıbı büyük mü', 'ayağım kaç santim', 'bir beden büyük mü', 'göğüs bel kalça',
    'üstüme uyar mı', 'metre', 'santimle ölç', 'ne giymeliyim small medium', 'nasıl ölçerim',
    'çentikli çubuk', 'vücut ölçüsü', 'geniş mi kalıp', 'xl olur mu',
  ],
};
