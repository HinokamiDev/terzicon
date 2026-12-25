import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Carousel', tr: 'Kaydırmalı görsel' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['slider', 'image slider', 'image carousel', 'card slider'],
    tr: ['slider', 'görsel kaydırıcı', 'kayan görseller', 'karusel'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(6.2, 2.6, 11.6, 14), evenRadius(p, 2))],
    // The cards before and after are only half in view.
    solid: [
      path(
        [
          [2, 5.4],
          [4.6, 5.4, 0],
          [4.6, 13.8, 0],
          [2, 13.8],
        ],
        evenRadius(p, 1.2),
      ),
      path(
        [
          [22, 5.4],
          [19.4, 5.4, 0],
          [19.4, 13.8, 0],
          [22, 13.8],
        ],
        evenRadius(p, 1.2),
      ),
      ...[7.8, 12, 16.2].map((x) => circle(x, 20.3, 1.2)),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swipe through images', 'sliding banner', 'homepage slider', 'swipe the cards',
    'product slider', 'gallery slider', 'rotating banner', 'next image', 'image gallery with dots',
    'cards side by side', 'hero slider', 'multiple photos post', 'scroll sideways',
    'swipeable cards', 'dots under the picture', 'slideshow', 'pictures that change by themselves',
    'featured products strip', 'testimonials slider', 'filmstrip', 'arrows on both sides',
    'instagram multi post', 'auto play banner', 'coverflow', 'logo strip',
    'big card small cards beside',
  ],
  tr: [
    'kaydırarak bak', 'kayan banner', 'ana sayfa slaytı', 'ürün kaydırıcı', 'yana kaydır',
    'sağa sola kaydır', 'görselleri kaydır', 'fotoğrafları kaydır', 'çoklu fotoğraf gönderisi',
    'altında noktalar olan resim', 'sıradaki görsel', 'yan yana kartlar', 'kart kaydırma',
    'dönen görseller', 'kayan resimler', 'vitrin görselleri', 'sayfanın tepesindeki değişen resim',
    'öne çıkan ürünler şeridi', 'kendi kendine geçen fotoğraflar', 'oklu fotoğraf şeridi', 'manşet',
    'instagramda çoklu gönderi', 'slayder', 'otomatik dönen afiş', 'referans logoları şeridi',
    'müşteri yorumları şeridi', 'ortada büyük yanlarda küçük', 'bir sonraki kartı göster',
  ],
};
