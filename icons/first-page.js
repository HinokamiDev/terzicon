import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'First page', tr: 'İlk sayfa' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['skip to start', 'double arrow left', 'jump to first', 'rewind'],
    tr: ['en başa git', 'çift ok sol', 'ilk sayfaya dön', 'geri sar'],
  },
  aliases: { sfSymbols: ['chevron.left.2', 'chevron.backward.2'], lucide: ['chevrons-left'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [18.6, 6],
          [12.6, 12],
          [18.6, 18],
        ],
        noRadius(p),
      ),
      line(
        [
          [11.4, 6],
          [5.4, 12],
          [11.4, 18],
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
    'go to first page', 'back to the beginning', 'start of list', 'page one',
    'front page of results', 'return to start', 'two arrows left', 'double chevron left',
    'left arrow with bar', 'chevrons left', 'pagination start', 'newest entries', 'start over',
    'beginning', 'first results', 'first record', 'all the way left', 'skip back',
    'go back to page 1', 'first item', 'jump to start',
  ],
  tr: [
    'birinci sayfa', 'başa dön', 'en baştaki sayfa', 'başlangıca git', 'baştan başla',
    'listenin başı', 'en öne git', 'birinci sıraya dön', 'iki tane sola ok', 'çift sol ok',
    'sola bakan iki ok', 'çizgili sol ok', 'çok ilerledim başa alayım', 'sayfa bire dön',
    'en yeni kayıtlar', 'en yeni yorumlar', 'sayfalama başı', 'hızlı geri', 'başa sar',
    'ilk kayda git', 'ilk ürünler', 'en baştan bak', 'bütün sayfaları geri al', 'ilk sonuçlar',
    'kapak sayfası', 'baş tarafa geç',
  ],
};
