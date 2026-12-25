import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Nested item', tr: 'Alt dal' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['sub item', 'sub category', 'arrow down right', 'indent', 'reply arrow'],
    tr: ['alt kategori', 'alt kırılım', 'aşağı ve sağa ok', 'bir alt basamak'],
  },
  aliases: { sfSymbols: ['arrow.turn.down.right'], lucide: ['corner-down-right'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      line(
        [
          [4 + half, 4],
          [4 + half, 14.6],
          [20 - half, 14.6],
        ],
        { ...p, radius: Math.max(p.radius, 1) },
      ),
      line(
        [
          [15, 9.4],
          [20.2 - half, 14.6],
          [15, 19.8],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'subcategory', 'submenu', 'subfolder', 'subtask', 'child item', 'children', 'nested list',
    'nested reply', 'one level down', 'branch', 'tree view', 'hierarchy', 'bent arrow',
    'l shaped arrow', 'corner down right', 'turn right arrow', 'indented row',
    'under this category', 'belongs to', 'threaded comment', 'sub level',
  ],
  tr: [
    'bunun altındakiler', 'altındaki seçenekler', 'alt başlık', 'alt menü', 'alt madde', 'alt grup',
    'alt klasör', 'alt seviye', 'alt kademe', 'bir kademe içeri', 'içeri girintili satır',
    'girinti', 'ağaç yapısı', 'dallanma', 'kıvrılan ok', 'köşeli ok', 'aşağı inip sağa dönen',
    'l şeklinde ok', 'yoruma cevap', 'cevabın altındaki cevap', 'alt yorum', 'bağlı kayıt',
    'bağlı öğe', 'alt görev', 'kategorinin içindekiler', 'alt kategorileri göster',
  ],
};
