import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Chevron up', tr: 'Yukarı ok ucu' },
  label: { en: 'Up', tr: 'Yukarı' },
  hint: { en: 'An open section or list closes.', tr: 'Açık bölüm ya da liste kapanıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['chevron', 'collapse', 'up'],
    tr: ['yukarı ok', 'yukarı', 'daralt', 'kapat akordeon', 'yukarı çık'],
  },
  aliases: { sfSymbols: ['chevron.up'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6, 15],
          [12, 9],
          [18, 15],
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
    'arrow up', 'up arrow', 'chevron up', 'caret up', 'up', 'collapse', 'close accordion',
    'hide details', 'fold up', 'point up', 'move up', 'sort ascending', 'fold this away',
    'hide the answer', 'too long close it', 'roof shape', 'upside down v', 'one row up', 'upward',
    'show less', 'roll up', 'tuck away', 'move higher', 'shut this section',
  ],
  tr: [
    'yukarı ok', 'yukarı', 'yukarı bakan ok', 'daralt', 'akordeonu kapat', 'yukarı köşeli ok',
    'yukarı yön', 'listeyi topla', 'detayları gizle', 'şapka işareti', 'üstü göster',
    'yukarıyı gösteren ok', 'menüyü yukarı topla', 'sırayı yükselt', 'burayı kapat yukarı',
    'açtığım yeri geri kapa', 'cevabı gizle', 'çok uzadı topla', 'üstteki satıra çık', 'ters v',
    'çatı şekli', 'yukarı doğru uç', 'bir üst sıraya al', 'açılanı topla', 'küçült bölümü',
    'yukarı kıvır', 'yukarı katla', 'bir üstüne geç', 'detay gizlensin', 'üst taraf',
  ],
};
