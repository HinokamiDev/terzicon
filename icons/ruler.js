import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Ruler', tr: 'Cetvel' },
  topic: 'School and science',
  sectors: ['home', 'software', 'education'],
  words: {
    en: ['measure length', 'centimetre', 'dimensions'],
    tr: ['santim', 'uzunluk ölç', 'ölçü aleti', 'boyutları gör'],
  },
  aliases: { sfSymbols: ['ruler'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [15.8, 2],
          [22, 8.2],
          [8.2, 22],
          [2, 15.8],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    details: (p.simple ? [0, 1] : [0, 1, 2]).map((i) => {
      const k = p.simple ? 4.6 : 3.4;
      const x = (p.simple ? 11.4 : 12.4) - i * k;
      const y = (p.simple ? 6.4 : 5.4) + i * k;
      return `M${round(x)} ${round(y)}L${round(x + 2.8)} ${round(y + 2.8)}`;
    }),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ruler tool', 'measure', 'measuring stick', 'how long is it', 'size guide', 'size chart',
    'product dimensions', 'marks along a strip', 'straightedge', 'tape measure', 'inches',
    'show rulers', 'measure distance', 'width and height', 'scale bar', 'school ruler',
    'measurement', 'how many cm', 'sizing',
  ],
  tr: [
    'cetvel aracı', 'ölçme', 'ölç', 'boy ölç', 'kaç santim', 'ölçü al', 'mesafe ölçmek',
    'çizgili uzun şerit', 'üstünde çentikler olan çubuk', 'düz çizgi çizme aleti', 'mezura gibi',
    'gönye', 'inç santim', 'boyut tablosu', 'beden ölçüleri', 'beden rehberi', 'ölçüm rehberi',
    'ürün ölçüleri', 'en boy kaç', 'cetveli göster', 'kılavuz çubuk', 'okul cetveli',
    'genişlik yükseklik', 'ne kadar uzun', 'milim hesabı', 'ölçü bilgisi',
  ],
};
