import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Shuffle', tr: 'Karıştır' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['random order', 'mix', 'play randomly'],
    tr: ['rastgele çal', 'karışık çal', 'sırayı karıştır'],
  },
  aliases: { sfSymbols: ['shuffle'] },
};

export function draw(p) {
  const x = round(22 - tipInset(p));
  const a = round(2 + capInset(p));
  return {
    lines: [
      `M${a} 6.8H6C11.4 6.8 12.4 17.2 17.4 17.2H${round(x - 0.4)}`,
      `M${a} 17.2H6C7.8 17.2 9 16 9.9 14.6M14 9.4C14.9 8 16 6.8 17.6 6.8H${round(x - 0.4)}`,
      line(
        [
          [x - 3.4, 3.4],
          [x, 6.8],
          [x - 3.4, 10.2],
        ],
        noRadius(p),
      ),
      line(
        [
          [x - 3.4, 13.8],
          [x, 17.2],
          [x - 3.4, 20.6],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { accent: 'lines 3 4', maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'randomize', 'random', 'shuffle play', 'crossed arrows', 'crossing arrows', 'jumble', 'mix up',
    'mixed order', 'surprise me', 'pick for me', 'any order', 'random pick', 'scramble',
    'shuffle songs', 'shuffle questions', 'feeling lucky', 'not the same order', 'random playlist',
    'draw lots', 'swap around',
  ],
  tr: [
    'karışık sıra', 'rastgele sırala', 'gelişigüzel', 'kesişen oklar', 'çapraz oklar',
    'birbirini kesen iki ok', 'listeyi karıştır', 'şarkıları karıştır', 'hep aynı sırada çalmasın',
    'sürpriz olsun', 'şansıma ne çıkarsa', 'rastgele seç', 'rastgele ürün göster', 'kura çek',
    'sırası fark etmez', 'karma', 'harmanla', 'kâğıtları kar', 'soruları karıştır',
    'fark etmez sen seç', 'bana bir şey öner', 'karma liste', 'düzensiz sıra', 'karışık liste',
    'rastgele getir',
  ],
};
