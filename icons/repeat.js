import { evenRadius, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Repeat', tr: 'Tekrarla' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['loop', 'play again', 'recurring', 'subscribe and save'],
    tr: ['döngü', 'başa sarıp çal', 'sürekli çal', 'düzenli sipariş'],
  },
  aliases: { sfSymbols: ['repeat'] },
};

export function draw(p) {
  const x = round(21.4 - tipInset(p));
  const q = {
    ...evenRadius(p, 3),
    radius: Math.max(Math.min(p.radius * 1.6, 3), p.radius ? 1 : 0),
  };
  return {
    lines: [
      line(
        [
          [24 - x + 0.6, 11.4],
          [24 - x + 0.6, 6.6],
          [x - 0.4, 6.6],
        ],
        q,
      ),
      line(
        [
          [x - 0.6, 12.6],
          [x - 0.6, 17.4],
          [24 - x + 0.4, 17.4],
        ],
        q,
      ),
      line(
        [
          [x - 3.4, 3.2],
          [x, 6.6],
          [x - 3.4, 10],
        ],
        noRadius(p),
      ),
      line(
        [
          [24 - x + 3.4, 14],
          [24 - x, 17.4],
          [24 - x + 3.4, 20.8],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { accent: 'lines 2 3', maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'repeat all', 'repeat one', 'on repeat', 'replay', 'loop song', 'keep playing',
    'two arrows in a loop', 'circular arrows', 'endless loop', 'auto renew', 'monthly delivery',
    'recurring order', 'buy again', 'reorder same items', 'recurring payment', 'repeats weekly',
    'every month', 'cycle', 'start over when finished', 'auto ship',
  ],
  tr: [
    'tekrar', 'yeniden çal', 'baştan çal', 'tekrar tekrar çal', 'şarkıyı tekrarla',
    'aynı şarkı dönsün', 'bitince başa dön', 'daire çizen iki ok', 'dikdörtgen çizen oklar',
    'dönen oklar', 'sonsuz döngü', 'abonelik yenilenir', 'otomatik yenileme', 'her ay gönder',
    'her ay gelsin', 'düzenli teslimat', 'tekrar sipariş ver', 'aynısından yine istiyorum',
    'tekrarlayan ödeme', 'yinelenen etkinlik', 'her hafta tekrar et', 'alışkanlık',
    'hiç durmadan çalsın', 'yine al', 'periyodik',
  ],
};
