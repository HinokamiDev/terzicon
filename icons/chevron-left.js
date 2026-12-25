import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Chevron left', tr: 'Sol ok ucu' },
  label: { en: 'Previous', tr: 'Önceki' },
  hint: { en: 'Slides to the previous one.', tr: 'Öncekine kayıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['chevron', 'previous', 'prev', 'left', 'previous slide'],
    tr: ['önceki', 'sol ok', 'sola kaydır', 'önceki slayt'],
  },
  aliases: { sfSymbols: ['chevron.left', 'chevron.backward'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [15, 6],
          [9, 12],
          [15, 18],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { mirrorInRtl: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'arrow left', 'left arrow', 'chevron left', 'previous', 'prev', 'left', 'caret left',
    'previous slide', 'previous page', 'scroll left', 'swipe left', 'point left', 'less than sign',
    'see the previous one', 'last photo again', 'left angle bracket', 'move left', 'preceding item',
    'leftward', 'carousel previous', 'one to the left', 'missed the last picture', 'earlier slide',
    'turn back a page', 'small tick pointing left',
  ],
  tr: [
    'sol ok', 'sola ok', 'sol', 'önceki', 'sola kaydır', 'sola bakan ok', 'önceki sayfa',
    'öncekine dön', 'sol yön', 'sol tarafı göster', 'sol köşeli ok', 'küçüktür işareti',
    'önceki görsel', 'sola git', 'bir önceki', 'bir önceki resme bak', 'öncekini kaçırdım',
    'evvelki', 'soldakini göster', 'karuseli geri al', 'sola çevir', 'bir öncekine geç',
    'önceki ürün', 'evvelki sayfa', 'sola doğru uç', 'soldaki resim', 'önceki fotoğraf',
    'kısa köşeli sol işaret', 'geçtiğim resmi göster', 'sol kenardaki ok', 'bundan öncesi',
  ],
};
