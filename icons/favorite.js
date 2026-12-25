import { draw as drawBookmark } from './bookmark.js';
import { draw as drawStar } from './star.js';

export const about = {
  name: { en: 'Favorite', tr: 'Favori' },
  label: { en: 'Favorites', tr: 'Favorilerim' },
  hint: { en: 'The product goes on the person’s list.', tr: 'Ürün kişinin listesine giriyor.' },
  topic: 'Cart and product',
  sectors: ['shopping'],
  words: {
    en: ['love', 'favourite', 'wishlist', 'heart', 'like', 'love', 'favourites'],
    tr: [
      'sevgi',
      'aşk',
      'beğen',
      'beğeni',
      'kalp',
      'istek listesi',
      'favorilere ekle',
      'favoriler',
      'beğendiklerim',
      'beğenilenler',
    ],
  },
  aliases: { sfSymbols: ['heart'] },
};

export function draw(p) {
  const tip = p.radius > 2 ? '13.35 20.25A1.8 1.8 0 0 1 10.65 20.25' : '12 21.8';
  return { body: [`M${tip}L3.33 11.85A5.4 5.4 0 1 1 12 5.47A5.4 5.4 0 1 1 20.67 11.85z`] };
}

export const options = { notification: true };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  heart: {
    name: { en: 'Favorite, heart', tr: 'Favori, kalp' },
    words: { en: ['heart icon'], tr: ['favori kalbi'] },
    draw,
  },
  star: {
    name: { en: 'Favorite, star', tr: 'Favori, yıldız' },
    words: { en: ['star favorite'], tr: ['favori yıldızı'] },
    draw: drawStar,
  },
  bookmark: {
    name: { en: 'Favorite, bookmark', tr: 'Favori, yer imi' },
    words: { en: ['bookmark favorite'], tr: ['favori yer imi'] },
    draw: drawBookmark,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'favourite', 'favorite', 'heart', 'like', 'love', 'wishlist', 'wish list', 'add to favourites',
    'save for later', 'my favorites', 'liked items', 'add to wishlist', 'heart shape',
    'maybe later', 'dont want to lose this', 'love it', 'keep an eye on this', 'my saved items',
    'gift ideas list', 'things i want', 'sweetheart shape', 'most loved', 'i like this',
    'shortlist', 'romantic symbol',
  ],
  tr: [
    'favori', 'favorilerim', 'kalp', 'beğen', 'beğeni', 'favorilere ekle', 'istek listesi',
    'beğendiklerim', 'listeme ekle', 'bunu sevdim', 'sonra bakmak için sakla', 'içi boş kalp',
    'kalp şekli', 'favoriye al', 'dilek listesi', 'sonra alırım belki', 'aklımda kalsın',
    'bunu kaybetmeyeyim', 'çok hoşuma gitti', 'gönlümden geçenler', 'bayıldım buna',
    'kaydettiklerim', 'hediye listem', 'alacağım bir gün', 'gözde', 'yürek', 'sevdiklerim',
    'göz koyduğum ürünler', 'en sevdiğim', 'beğenilenler listesi', 'aşk işareti', 'kenara ayır',
  ],
};
