import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Code', tr: 'Kod' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['developer', 'source code', 'programming', 'embed', 'html'],
    tr: ['yazılım', 'geliştirici', 'kaynak kodu', 'programlama', 'gömme kodu'],
  },
  aliases: { sfSymbols: ['chevron.left.forwardslash.chevron.right', 'curlybraces'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [7.6, 6],
          [2 + p.weight * (p.roundCaps ? 0.5 : 0.72), 12],
          [7.6, 18],
        ],
        noRadius(p),
      ),
      line(
        [
          [16.4, 6],
          [22 - p.weight * (p.roundCaps ? 0.5 : 0.72), 12],
          [16.4, 18],
        ],
        noRadius(p),
      ),
      'M13.8 4.6L10.2 19.4',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'coding', 'programmer', 'software', 'software developer', 'developers', 'for developers',
    'dev docs', 'angle brackets', 'greater than less than', 'brackets', 'less than sign',
    'embed code', 'embed on your site', 'add to my website', 'snippet', 'copy code', 'view source',
    'learn to code', 'web development', 'computer language',
  ],
  tr: [
    'yazılımcı', 'yazılımcılar için', 'programcı', 'kodlama', 'kodlama öğrenmek', 'kodlama kursu',
    'siteme ekle', 'sitene göm', 'siteye yerleştir', 'kodu kopyala', 'geliştiriciler için',
    'geliştirici belgeleri', 'api', 'api belgeleri', 'css', 'javascript', 'betik', 'script',
    'açılı parantez', 'büyüktür küçüktür işareti', 'ok gibi iki işaret', 'bilgisayar dili',
    'site yapmak', 'uygulama yazmak', 'teknik ekip', 'bilişim',
  ],
};
