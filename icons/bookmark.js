import { path } from '#draw';

export const about = {
  name: { en: 'Bookmark', tr: 'Yer imi' },
  label: { en: 'Save for later', tr: 'Listeye ekle' },
  hint: { en: 'The page is kept to read later.', tr: 'Yazı sonra okunmak için ayrılıyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['save for later', 'add to list'],
    tr: ['listeye ekle', 'listeme ekle', 'sonra al'],
  },
  aliases: { sfSymbols: ['bookmark'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 2],
          [19, 2],
          [19, 22, 0.4],
          [12, 16.8, 0.4],
          [5, 22, 0.4],
        ],
        p,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bookmark', 'save for later', 'read later', 'bookmarks', 'saved items', 'ribbon marker',
    'mark page', 'saved posts', 'keep for later', 'page marker', 'add to reading list', 'saved',
    'where i left off', 'no time to read now', 'come back to this', 'strip between pages',
    'keep this article', 'ill read it tonight', 'save this post', 'remember this page',
    'my saved articles', 'tag this page', 'ribbon with notch', 'stash',
  ],
  tr: [
    'yer imi', 'yer işareti', 'sonra oku', 'sonraya sakla', 'kurdele işareti', 'kitap ayracı',
    'ayraç', 'kaydedilen yazılar', 'listeme ekle', 'sonra bakacağım', 'yazıyı ayır',
    'kaydedilenler', 'işaretle', 'okuma listesine ekle', 'kaldığım yer',
    'şimdi vaktim yok okumaya', 'burada kalayım', 'sayfayı işaretle', 'sık kullanılanlara ekle',
    'kitabın arasına konan', 'ucu çatallı şerit', 'unutmadan sakla yazıyı', 'akşam okurum',
    'arşivime at', 'tekrar döneceğim', 'haberi kaydet', 'saklananlar', 'sayfa ayırıcı',
    'bana ayır', 'kırlangıç kuyruklu şerit', 'okuma listesi',
  ],
};
