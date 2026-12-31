import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Backspace', tr: 'Geri silme tuşu' },
  topic: 'Software and work',
  sectors: ['software', 'electronics'],
  words: {
    en: ['delete key', 'delete left', 'erase character'],
    tr: ['geri tuşu', 'silme tuşu', 'harf sil'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 12, 0.5],
          [8.6, 4.2, 0.6],
          [22, 4.2],
          [22, 19.8],
          [8.6, 19.8, 0.6],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    details: ['M11.6 9L17.6 15M17.6 9L11.6 15'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'backspace key', 'delete last letter', 'erase one letter', 'remove last digit', 'clear input',
    'wrong number typed', 'arrow with an x', 'keyboard delete', 'fix a typo', 'keypad delete',
    'clear the field', 'delete text', 'x in an arrow', 'delete a digit', 'erase what i typed',
    'erase last letter', 'left arrow with x', 'keyboard erase key', 'undo typed character',
    'delete one character back', 'x in pointed tag', 'clear pin digit', 'arrow shaped key x',
    'go back one letter',
  ],
  tr: [
    'son harfi sil', 'son rakamı sil', 'yanlış yazdım', 'bir harf geri', 'klavyede silme',
    'yazdığımı sil', 'alanı temizle', 'içinde çarpı olan ok', 'tuş takımı sil',
    'numarayı yanlış girdim', 'geri sil', 'metni sil', 'bir karakter sil', 'girişi temizle',
    'soldaki harfi sil', 'klavyede silme tuşu', 'yazdığımı geri sil', 'sola bakan çarpılı etiket',
    'yanlış yazdım sil', 'rakamı sil', 'tuş takımında silme', 'şifreyi yanlış girdim',
    'soldaki karakteri sil', 'bir karakter geri', 'sola doğru silmek', 'numara çevirirken silmek',
    'pin ekranı silme',
  ],
};
