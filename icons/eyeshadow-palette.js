import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Eyeshadow palette', tr: 'Göz farı' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['eyeshadow', 'makeup palette', 'blush', 'compact'],
    tr: ['far paleti', 'makyaj paleti', 'allık', 'aynalı palet'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2.6, 20, 11.6), evenRadius(p, 2.4))],
    dots: [circle(7.2, 8.4, 1.8), circle(12, 8.4, 1.8), circle(16.8, 8.4, 1.8)],
    solid: [path(rect(2, 17, 7.4, 4.2), evenRadius(p, 2.1))],
    lines: [`M9 19.1H${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'eye makeup', 'shadow palette', 'pan of colours', 'powder compact', 'highlighter palette',
    'contour kit', 'makeup set', 'cosmetics', 'smoky eye', 'nude palette', 'glitter shadow',
    'box with mirror and colours', 'pressed powder', 'eye colour', 'beauty palette',
    'makeup section', 'shimmer', 'face palette',
  ],
  tr: [
    'göz makyajı', 'farlar', 'far seti', 'renkli far kutusu', 'küçük renk gözleri olan kutu',
    'kare kutuda yuvarlak renkler', 'pudra kutusu', 'aynalı pudra', 'allık paleti',
    'aydınlatıcı paleti', 'kontür paleti', 'makyaj seti', 'makyaj malzemeleri', 'göze sürülen renk',
    'bronzer', 'göz boyası', 'dumanlı göz', 'nude far', 'simli far', 'kompakt pudra',
    'kapağı açık kutu', 'makyaj kategorisi', 'gelin makyajı', 'farımı seçmek',
    'renk seçenekleri kozmetik', 'highlighter',
  ],
};
