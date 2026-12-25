import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Book', tr: 'Kitap' },
  topic: 'Home and electronics',
  sectors: ['books', 'education'],
  words: { en: ['books', 'library'], tr: ['kitaplar', 'kitaplık', 'roman'] },
  aliases: { sfSymbols: ['book'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3.4],
          [9.4, 3.4],
          [12, 5.2, 0],
          [14.6, 3.4],
          [22, 3.4],
          [22, 19.2],
          [14.6, 19.2],
          [12, 21, 0],
          [9.4, 19.2],
          [2, 19.2],
        ],
        maxRadius(p, 2),
      ),
    ],
    details: ['M12 5V21'],
    cutouts: ['M12 2V24'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'book', 'books', 'reading', 'library', 'novel', 'open book', 'textbook', 'literature',
    'publication', 'read a book', 'bookshelf', 'guidebook', 'something to read tonight',
    'pages you turn', 'story', 'dictionary', 'ebook', 'encyclopedia', 'bookstore', 'reading corner',
    'magazine', 'author works', 'paperback', 'chapters', 'read more', 'study', 'education',
    'knowledge', 'guide', 'documentation', 'manual', 'open pages', 'learn', 'docs', 'blue book',
    'closed book', 'handbook', 'reference', 'green book', 'school', 'reading list', 'volume',
    'red book', 'hardcover', 'course book', 'orange book',
  ],
  tr: [
    'kitap', 'kitaplar', 'kitaplık', 'roman', 'açık kitap', 'okuma', 'kitap okumak istiyorum',
    'yayınlar', 'kütüphane', 'ders kitabı', 'eser', 'rehber kitap', 'okuma listesi',
    'kapaklı kitap', 'edebiyat', 'okuyacak bir şeyler', 'sayfaları çevrilen şey',
    'yazarın son çalışması', 'öykü', 'masal', 'şiir kitabı', 'kitapçı', 'okuma köşesi',
    'ansiklopedi', 'sözlük', 'kılavuzu aç', 'bu hafta ne okusam', 'cilt', 'sayfaları açık duran',
    'e kitap', 'sahaf', 'açık sayfalar', 'kitap oku', 'ders çalışmak', 'okul', 'öğrenme', 'kılavuz',
    'belgeler rehberi', 'iki sayfa açık', 'defter', 'roman okumak', 'kullanım kılavuzu',
    'mavi kitap', 'mavi kapaklı kitap', 'kapalı kitap', 'kaynak kitap', 'eğitim',
    'mavi defter kitap', 'okul kitabı', 'yeşil kitap', 'yeşil kapaklı kitap', 'okumak', 'kaynak',
    'çevre kitabı', 'kapalı yeşil cilt', 'yayın', 'kırmızı kitap', 'el kitabı', 'kitap kapağı',
    'ders', 'turuncu kitap', 'turuncu cilt', 'fantastik kitap',
  ],
};
