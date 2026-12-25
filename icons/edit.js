import { evenRadius, line, maxRadius, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Edit', tr: 'Düzenle' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['pencil', 'modify'], tr: ['kalem', 'değiştir'] },
  aliases: { sfSymbols: ['pencil'], lucide: ['pen', 'pen-line'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 21.4, 0.35],
          [3.7, 15.5, 0.3],
          [16.2, 3, 0.8],
          [21, 7.8, 0.8],
          [8.5, 20.3, 0.3],
        ],
        p,
      ),
    ],
    details: ['M13 6.2L17.8 11'],
    cutouts: ['M10 3.2L20.8 14'],
  };
}

export const options = { maxWeight: 2.3 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  pencil: {
    name: { en: 'Edit, pencil', tr: 'Düzenle, kalem' },
    words: { en: ['edit pencil'], tr: ['düzenleme kalemi'] },
    draw,
  },
  square: {
    accent: 'rest',
    name: { en: 'Edit, square', tr: 'Düzenle, kare' },
    words: { en: ['compose', 'pencil square'], tr: ['kare ve kalem'] },
    maxWeight: 2.1,
    draw: (p) => {
      const half = p.weight / 2;
      const k = 0.7;
      const toX = (x) => round(22 - (21 - x) * k);
      const toY = (y) => round(2 + (y - 3) * k);
      return {
        selected: {
          body: [path(rect(2, 4.4, 17.6, 17.6), maxRadius(p, 2.8))],
          lines: null,
          gap: [
            path(
              [
                [0.4, 23.6],
                [1.7, 14.4],
                [16.2, -0.1],
                [24.1, 7.8],
                [9.6, 22.3],
              ].map(([x, y]) => [toX(x), toY(y)]),
              noRadius(p),
            ),
          ],
          solid: [
            path(
              [
                [2.6, 21.4, 0.35],
                [3.7, 15.5, 0.3],
                [16.2, 3, 0.8],
                [21, 7.8, 0.8],
                [8.5, 20.3, 0.3],
              ].map(([x, y, o]) => [toX(x), toY(y), o]),
              evenRadius(p, 1.6),
            ),
          ],
        },
        body: [
          path(
            [
              [2.6, 21.4, 0.35],
              [3.7, 15.5, 0.3],
              [16.2, 3, 0.8],
              [21, 7.8, 0.8],
              [8.5, 20.3, 0.3],
            ].map(([x, y, o]) => [toX(x), toY(y), o]),
            evenRadius(p, 1.6),
          ),
        ],
        lines: [
          line(
            [
              [10.4, 4.4 + half * 0.2],
              [2 + half, 4.4 + half * 0.2],
              [2 + half, 22 - half],
              [19.6 - half * 0.2, 22 - half],
              [19.6 - half * 0.2, 13.6],
            ],
            maxRadius(p, 2.4),
          ),
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'edit', 'pencil', 'modify', 'change', 'write', 'update', 'rename', 'pen', 'correct',
    'edit text', 'fix a mistake', 'compose', 'made a typo', 'revise', 'amend', 'tweak',
    'make changes', 'adjust details', 'writing tool', 'rewrite', 'need to change this',
    'touch up', 'alter', 'edit post', 'author', 'writer', 'columnist',
  ],
  tr: [
    'düzenle', 'kalem', 'güncelle', 'düzelt', 'kurşun kalem', 'yazıyı değiştir',
    'bilgileri düzelt', 'yaz', 'yeniden düzenle', 'yanlış yazdım', 'kalemle yaz', 'metni düzenle',
    'düzenleme yap', 'adını değiştir', 'hata yapmışım', 'harf hatası var', 'üstünde oynama yap',
    'revize et', 'tashih', 'elden geçir', 'bilgim değişti', 'yazdığımı düzelteceğim',
    'yazı aracı', 'ucu sivri yazı gereci', 'içeriği yenile', 'eklediklerimi değiştir',
    'tadilat yap', 'rötuş yap', 'değiştirmek istiyorum', 'başlığı değiştir', 'yazar', 'yazarlar',
    'yazarlarımız', 'köşe yazarı',
  ],
};
