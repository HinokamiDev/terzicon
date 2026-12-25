import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Flip', tr: 'Aynala' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['mirror', 'flip horizontal', 'symmetry'],
    tr: ['yatay çevir', 'ters çevir', 'simetri', 'ayna görüntüsü'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8.8, 5],
          [8.8, 19],
          [2, 19],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    solid: [
      path(
        [
          [15.2, 5],
          [22, 19],
          [15.2, 19],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    lines: (p.simple
      ? [
          [2, 8.6],
          [15.4, 22],
        ]
      : [
          [2, 6],
          [9.4, 14.6],
          [18, 22],
        ]
    ).map(([a, b]) => `M12 ${round(a + capInset(p))}V${round(b - capInset(p))}`),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'flip image', 'reflect', 'reflection', 'flip vertical', 'mirror horizontally',
    'swap left and right', 'selfie looks backwards', 'text is backwards', 'two facing triangles',
    'mirrored copy', 'face the other way', 'flip photo', 'upside down flip', 'reverse image',
    'mirror tool', 'dashed centre line', 'invert direction', 'flip object', 'mirror effect',
    'like in a mirror',
  ],
  tr: [
    'aynalama', 'ayna efekti', 'yansıt', 'yansıma', 'dikey çevir', 'yatay aynala', 'dikey aynala',
    'sağı sola al', 'tersine döndür sağ sol', 'fotoğraf ters çıkmış', 'selfie ters görünüyor',
    'yazı ters çıktı', 'karşılıklı iki üçgen', 'ortada kesik çizgili iki şekil', 'simetrik kopya',
    'görseli yansıt', 'solu sağa geçir', 'baş aşağı yansıt', 'resmi takla attır', 'ters yüz et',
    'diğer yöne baksın', 'yüzü öbür tarafa dönsün', 'aynadaki gibi', 'yansımasını al',
    'simetri aracı', 'ayna görünümü',
  ],
};
