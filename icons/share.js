import { circle, line, maxRadius, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Share', tr: 'Paylaş' },
  hint: { en: 'The content goes to someone else.', tr: 'İçerik başka birine gidiyor.' },
  topic: 'Contact',
  sectors: ['core'],
  words: { en: ['social share'], tr: ['yay'] },
};

export function draw(p) {
  return {
    body: p.simple
      ? [circle(17.8, 5.5, 3.45), circle(6, 12, 3.9), circle(17.8, 18.5, 3.45)]
      : [circle(17.8, 5.3, 3.3), circle(5.8, 12, 3.8), circle(17.8, 18.7, 3.3)],
    lines: ['M8.6 10.4L15.2 6.8M8.6 13.6L15.2 17.2'],
    selected: { body: [circle(17.6, 6.2, 4.1), circle(6.4, 12, 4.4), circle(17.6, 17.8, 4.1)] },
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  dots: {
    name: { en: 'Share, dots', tr: 'Paylaş, nokta' },
    words: { en: ['share nodes'], tr: ['üç nokta paylaş'] },
    draw,
  },
  up: {
    name: { en: 'Share, up', tr: 'Paylaş, yukarı ok' },
    words: { en: ['share up'], tr: ['kutudan yukarı ok'] },
    maxWeight: 2.3,
    draw: (p) => {
      const half = p.weight / 2;
      const u = round(2 + half * 1.42);
      return {
        lines: [
          line(
            [
              [8, 9.4],
              [3.6 + half, 9.4],
              [3.6 + half, 22 - half],
              [20.4 - half, 22 - half],
              [20.4 - half, 9.4],
              [16, 9.4],
            ],
            maxRadius(p, 2.2),
          ),
          `M12 ${round(u + 0.4)}V14.6`,
          line(
            [
              [7.8, u + 4.2],
              [12, u],
              [16.2, u + 4.2],
            ],
            noRadius(p),
          ),
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'share', 'social share', 'share link', 'send to a friend', 'share button', 'share post',
    'spread the word', 'share sheet', 'recommend', 'share this', 'pass it on',
    'three connected dots', 'show this to my mum', 'tell a friend', 'copy link', 'let others see',
    'post it online', 'send this to someone', 'forward it', 'share with family', 'broadcast',
    'box with arrow up', 'link to this page', 'get others opinions',
  ],
  tr: [
    'paylaş', 'paylaşım', 'gönderiyi paylaş', 'arkadaşıma gönder', 'bağlantıyı yolla',
    'linki paylaş', 'sosyal medyada paylaş', 'birine göster', 'dışa aktar', 'yukarı oklu kutu',
    'üç bağlı nokta', 'başkasına ilet', 'arkadaşımla paylaşmak istiyorum',
    'linki kopyalayıp gönder', 'yay', 'bunu anneme yolla', 'eşime göstereyim', 'arkadaşım görsün',
    'mesajla yolla', 'herkese duyur', 'bağlantıyı kopyala', 'grupta paylaş', 'sen de gör',
    'hikayene ekle', 'dallanan üç daire', 'sosyal ağda yayınla', 'dostuna ilet',
    'birine tavsiye et', 'başkaları da görsün', 'linki at', 'ailemle paylaşayım',
  ],
};
