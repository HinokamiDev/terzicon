import { capInset, evenRadius, line, noRadius, path, rect, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Rotate', tr: 'Döndür' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['rotate left', 'turn image', 'ninety degrees'],
    tr: ['sola döndür', 'resmi çevir', 'doksan derece', 'yan çevir'],
  },
  aliases: { sfSymbols: ['rotate.left'] },
};

export function draw(p) {
  const x = round(9 + tipInset(p));
  return {
    body: [path(rect(2, 10, 12, 12), evenRadius(p, 2))],
    lines: [
      line(
        [
          [x + 3, 2.2],
          [x, 5.4],
          [x + 3, 8.6],
        ].map(([a, b]) => [round(a), b]),
        noRadius(p),
      ),
      `M${round(x + 0.4)} 5.4H15A5.4 5.4 0 0 1 20.4 10.8V${round(15 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rotation', 'rotate right', 'fix sideways photo', 'picture is upside down',
    'curved arrow with square', 'clockwise', 'counterclockwise', 'change angle', 'quarter turn',
    'rotate page', 'rotate pdf', 'turn it upright', 'spin object', 'tilt', 'rotate tool',
    'photo is crooked', 'turn ninety', 'portrait to landscape', 'one eighty', 'turn picture around',
  ],
  tr: [
    'döndürme', 'çevir', 'sağa döndür', 'yan yatmış fotoğrafı düzelt', 'resim yamuk duruyor',
    'fotoğraf baş aşağı', 'dik çevir', 'yuvarlak ok', 'köşede kavisli ok', 'saat yönünde çevir',
    'saat yönünün tersine', 'açıyı değiştir', 'çeyrek tur', 'yüz seksen derece', 'görseli döndür',
    'sayfayı yan çevir', 'pdf sayfasını döndür', 'dikey yap', 'yataydan dikeye', 'resmi düz tut',
    'biraz eğ', 'açı ver', 'nesneyi çevir', 'tur attır', 'dönme aracı', 'yönünü değiştir resmin',
  ],
};
