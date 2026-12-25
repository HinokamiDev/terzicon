import { path, round } from '#draw';

export const about = {
  name: { en: 'Star', tr: 'Yıldız' },
  hint: { en: 'A score or review.', tr: 'Puan ya da değerlendirme.' },
  topic: 'Contact',
  sectors: ['core'],
  words: { en: ['rating', 'stars'], tr: ['puan', 'değerlendirme puanı', 'yıldız ver'] },
  aliases: { sfSymbols: ['star'] },
};

export function draw(p) {
  const size = p.radius > 2.5 ? 11.6 : p.radius > 1.5 ? 11.1 : 10.7;
  const c = 12.95;
  return {
    body: [
      path(
        [...Array(10)].map((_, i) => {
          const a = -Math.PI / 2 + (i * Math.PI) / 5;
          const q = i % 2 ? size * 0.47 : size;
          return [round(12 + q * Math.cos(a)), round(c + q * Math.sin(a)), i % 2 ? 0 : 0.42];
        }),
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.5, half: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'star', 'stars', 'rating', 'rate', 'review score', 'five stars', 'rate this', 'customer rating',
    'reviews', 'star rating', 'score', 'give a star', 'feedback stars', 'is it any good',
    'what do buyers think', 'out of five', 'leave a review', 'best rated', 'night sky shape',
    'very satisfied', 'one star', 'how was it', 'grade', 'top rated', 'share your experience',
  ],
  tr: [
    'yıldız', 'değerlendirme', 'puan ver', 'yıldız ver', 'ürün puanı', 'değerlendirme puanı',
    'beş yıldız', 'yorumlar ve puan', 'oy ver', 'kaç yıldız', 'beş köşeli yıldız',
    'kullanıcı değerlendirmesi', 'memnuniyet', 'ürünü değerlendir', 'reyting', 'alanlar ne demiş',
    'memnun kaldım', 'iyi mi bu ürün', 'kaç puan almış', 'tavsiye eder misiniz', 'not ver',
    'beş üzerinden', 'puanla', 'en beğenilen', 'gökyüzündeki', 'deneyimini anlat', 'on numara',
    'müşteri notu', 'hiç beğenmedim bir yıldız', 'sitare', 'yorum yaz',
  ],
};
