import { evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Chess', tr: 'Satranç' },
  topic: 'Games and culture',
  sectors: ['books', 'software'],
  words: {
    en: ['rook', 'strategy', 'board game', 'castle'],
    tr: ['kale', 'strateji', 'zekâ oyunu', 'hamle'],
  },
};

/** The rook, for strategy. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [4.6, 2],
          [8.4, 2],
          [8.4, 4.8],
          [10.2, 4.8],
          [10.2, 2],
          [13.8, 2],
          [13.8, 4.8],
          [15.6, 4.8],
          [15.6, 2],
          [19.4, 2],
          [19.4, 8.4, 1.4],
          [16.6, 10.8, 0.6],
          [17.4, 18.2, 0],
          [6.6, 18.2, 0],
          [7.4, 10.8, 0.6],
          [4.6, 8.4, 1.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    lines: [ground(p, 3.6, 20.4)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'checkmate', 'your move', 'plan ahead', 'think ahead', 'our strategy', 'tactics', 'mind game',
    'chess set', 'chess lessons', 'game piece', 'black and white board', 'fortress', 'rook',
    'chess rook', 'castle piece', 'chess', 'chess piece', 'tower', 'castling', 'chess castle',
    'board game', 'strategy', 'chess club', 'turret',
  ],
  tr: [
    'şah mat', 'taş oynat', 'siyah beyaz tahta', 'planlı hareket et', 'iyi düşün', 'stratejimiz',
    'kutu oyunları', 'tepesi dişli kule', 'zekâ geliştiren oyun', 'satranç kursu', 'satranç takımı',
    'sıradaki hamlem ne', 'taktik', 'hisar', 'satranç kalesi', 'kale', 'satranç', 'satranç taşı',
    'burç', 'mazgallı kule', 'rok', 'satranç oyunu', 'kale hamlesi', 'düz giden taş',
    'satranç kulübü', 'hisar kulesi', 'strateji oyunu kale', 'satranç dersi',
  ],
};
