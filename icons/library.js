import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Library', tr: 'Kitaplık' },
  topic: 'School and science',
  sectors: ['books', 'education'],
  words: {
    en: ['bookshelf', 'books', 'my collection'],
    tr: ['kütüphane', 'kitap rafı', 'koleksiyonum', 'arşivim'],
  },
  aliases: { sfSymbols: ['books.vertical'] },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 3, 5.6, 18.4), evenRadius(p, 1.2)),
      path(rect(8.3, 3, 5.6, 18.4), evenRadius(p, 1.2)),
      path(
        [
          [14.6, 6],
          [19.4, 4.8],
          [22.4, 19.8],
          [17.6, 21],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    details: p.simple ? null : ['M2 7.6H7.6M8.3 7.6H13.9'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bookcase', 'row of books', 'books on a shelf', 'borrow a book', 'reading list', 'my library',
    'my books', 'ebooks', 'digital library', 'resources', 'bookstore', 'bookshop', 'publications',
    'saved content', 'purchased content', 'reading room', 'study place', 'where to find books',
    'reading corner', 'content library',
  ],
  tr: [
    'kitap dolabı', 'kitaplar', 'kitaplarım', 'yan yana kitaplar', 'raftaki kitaplar',
    'dizili kitaplar', 'kitap ödünç al', 'kitap nerede bulurum', 'kitap oku', 'kitap listem',
    'okuma listem', 'okuduklarım', 'e kitaplar', 'dijital kütüphane', 'kaynaklar', 'kaynakça',
    'kitapçı', 'kitap kategorisi', 'yayınlarımız', 'satın aldığım içerikler', 'kayıtlı içeriklerim',
    'oyun kütüphanem', 'kütüphane üyeliği', 'sessiz çalışma yeri', 'evdeki kitapları dizmek',
    'okuma köşesi',
  ],
};
