import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Last page', tr: 'Son sayfa' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['skip to end', 'double arrow right', 'jump to last', 'fast forward'],
    tr: ['en sona git', 'sona atla', 'çift ok sağ', 'ileri sar'],
  },
  aliases: { sfSymbols: ['chevron.right.2', 'chevron.forward.2'], lucide: ['chevrons-right'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [5.4, 6],
          [11.4, 12],
          [5.4, 18],
        ],
        noRadius(p),
      ),
      line(
        [
          [12.6, 6],
          [18.6, 12],
          [12.6, 18],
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
    'go to last page', 'go to the end', 'end of list', 'final page', 'last one', 'two arrows right',
    'double chevron right', 'right arrow with bar', 'chevrons right', 'skip all pages',
    'pagination end', 'oldest entries', 'how many pages', 'last results', 'last record',
    'jump to end', 'skip ahead', 'all the way right', 'end', 'skip forward', 'last item',
  ],
  tr: [
    'en sondaki sayfa', 'sona git', 'sonuncuya git', 'sondaki ürünler', 'en son sayfayı aç',
    'listenin sonu', 'sonuna kadar atla', 'bitişe git', 'hepsini geç', 'iki tane sağa ok',
    'çift sağ ok', 'yan yana iki ok', 'ok ve dikey çizgi', 'kaç sayfa var', 'sayfaları atla',
    'tek tek geçmek istemiyorum', 'en eski yorumlar', 'en eski kayıtlar', 'sayfa numaraları',
    'son kayda git', 'sonuna gel', 'sayfalama sonu', 'hızlı ileri', 'sona sar', 'final sayfası',
    'son bölüme geç',
  ],
};
