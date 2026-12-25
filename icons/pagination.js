import { evenRadius, line, noRadius, path, rect, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Pagination', tr: 'Sayfalama' },
  topic: 'Search and navigation',
  sectors: ['software'],
  words: {
    en: ['page numbers', 'pager', 'page navigation'],
    tr: ['sayfa numaraları', 'sayfa geçişi', 'sayfalar arası geçiş'],
  },
};

export function draw(p) {
  const soft = evenRadius(p, 1);
  const tip = 2.4 + tipInset(p);
  const chevron = (x, open) =>
    line(
      [
        [round(open), 14.6],
        [round(x), 17.8],
        [round(open), 21],
      ],
      noRadius(p),
    );
  return {
    // Three pages in a row, the open one is filled; back and forward stand on both sides below.
    body: [path(rect(2, 3, 6, 7.4), soft), path(rect(16, 3, 6, 7.4), soft)],
    solid: [path(rect(9.4, 3, 5.2, 7.4), soft)],
    lines: [chevron(tip, tip + 3.2), chevron(24 - tip, 20.8 - tip)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'next page previous page', 'results pages', 'go to page', 'page two', 'split into pages',
    'page control', 'page switcher', 'more results', 'items per page', 'page indicator',
    'browse pages', 'which page am i on', 'list pages', 'page buttons', 'search result pages',
    'numbers at the bottom', 'one two three dots', 'older posts', 'previous and next',
    'load next page', 'jump to page', 'how many pages total', 'turn the page online', 'paging',
    'lost my place in list', 'numbered navigation', 'results split up',
  ],
  tr: [
    'sonraki sayfa önceki sayfa', 'sayfaya git', 'ikinci sayfa', 'sonuç sayfaları',
    'sayfa değiştir', 'sayfa düğmeleri', 'sayfa göstergesi', 'sayfa başına ürün', 'kaçıncı sayfa',
    'sayfalara böl', 'liste sayfaları', 'sayfa sayfa gez', 'ileri geri sayfa',
    'arama sonuç sayfaları', 'diğer sayfalar', 'sonuçların devamı nerede',
    'kaldığım sayfayı bulamıyorum', 'bir iki üç nokta nokta', 'altta duran numaralar',
    'son sayfaya kadar git', 'önceki ve sonraki', 'blog sayfaları arasında gezin',
    'listenin altındaki rakamlar', 'sayfa çevirme', 'toplam kaç sayfa var', 'rakamlı gezinme',
    'bölüm bölüm göster', 'daha eski yazılar', 'otuz sayfa ürün',
  ],
};
