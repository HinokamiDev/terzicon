import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Back to top', tr: 'Başa dön' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['scroll to top'], tr: ['yukarı çık', 'en üste', 'sayfa başı'] },
  aliases: { sfSymbols: ['chevron.up.2', 'arrow.up.to.line'], lucide: ['chevrons-up'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6, 11.4],
          [12, 5.4],
          [18, 11.4],
        ],
        noRadius(p),
      ),
      line(
        [
          [6, 18.6],
          [12, 12.6],
          [18, 18.6],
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
    'back to top', 'scroll to top', 'go to top', 'top of page', 'jump to top', 'return to top',
    'scroll up', 'up to start', 'move to top', 'page top', 'arrow to bar', 'scrolled too far',
    'take me to the start', 'long page', 'up to the header', 'arrow hitting a line',
    'tired of scrolling', 'beginning of page', 'first line', 'rocket up', 'skip to top',
    'all the way up', 'return to the beginning', 'top arrow', 'go up', 'upward', 'up arrow',
  ],
  tr: [
    'başa dön', 'yukarı çık', 'en üste', 'sayfa başı', 'sayfanın başına dön', 'en yukarı',
    'en başa', 'üste git', 'yukarı kaydır', 'top', 'sayfa tepesine', 'üstü çizgili ok',
    'hızlıca yukarı', 'tepeye çık', 'başa sar sayfayı', 'çok aşağı indim',
    'uzun sayfadan çıkamadım', 'ilk başa götür', 'menüye geri çıkayım', 'sayfanın en üstü',
    'tavana değen ok', 'başlangıca dön', 'kaydırmaktan yoruldum', 'çizgiye çıkan ok', 'başlığa dön',
    'en baştaki yer', 'roket gibi yukarı', 'asansör gibi çık', 'sayfa sonundan dön',
    'tek tıkla yukarı', 'ilk satıra git', 'yukarı ok', 'en yukarı çık', 'top yazılı ok', 'yukarıya',
    'sayfanın tepesi', 'zirve', 'en iyiler', 'tepeye', 'ilk sıraya',
  ],
};
