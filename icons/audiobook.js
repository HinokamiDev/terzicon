import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Audiobook', tr: 'Sesli kitap' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['listen to a book', 'audio story'],
    tr: ['kitap dinle', 'kulaklıkla kitap', 'sesli hikâye'],
  },
  aliases: { sfSymbols: ['headphones.circle'] },
};

export function draw(p) {
  return {
    lines: ['M3.4 14.6V11.4A8.6 8.6 0 0 1 20.6 11.4V14.6'],
    solid: [
      path(rect(2, 13, 3.8, 7), evenRadius(p, 1.4)),
      path(rect(18.2, 13, 3.8, 7), evenRadius(p, 1.4)),
    ],
    body: [
      'M12 11.8C10.6 10.4 9 10 7.4 10V19C9 19 10.6 19.6 12 21C13.4 19.6 15 19 16.6 19V10C15 10 13.4 10.4 12 11.8z',
    ],
    details: p.simple ? null : ['M12 12V20.6'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'audio book', 'listen instead of read', 'spoken book', 'narrated story', 'read it to me',
    'book with headphones', 'bedtime story audio', 'start listening', 'narrator',
    'listen while driving', 'talking book', 'audio edition', 'listen to chapter', 'audio library',
    'hear the novel', 'books for commute', 'listening version', 'read aloud book',
    'tired eyes listen', 'recorded reading', 'kids audio tales',
  ],
  tr: [
    'kitap dinlemek', 'kulaklıklı kitap', 'sesli roman', 'okumak yerine dinle',
    'yolda kitap dinlemek', 'seslendirilmiş kitap', 'sesli yayın kütüphanesi', 'anlatıcı okusun',
    'bana oku', 'sesli masal', 'uyku hikayesi dinle', 'dinlemeye başla',
    'gözlerim yoruldu dinleyeyim', 'kitabın ses kaydı', 'dinlenen kitap', 'kitaplıkta kulaklık',
    'sesli sürüm', 'arabada kitap dinle', 'masal dinlet', 'seslendirmen', 'bölüm dinle',
    'sesli dinleme', 'kitap ve kulaklık', 'görme engelli için kitap', 'okutmak istiyorum',
    'sesli versiyonu var mı',
  ],
};
