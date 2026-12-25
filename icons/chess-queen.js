import { circle, evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Chess queen', tr: 'Satranç veziri' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['queen piece', 'strongest piece', 'chessman'],
    tr: ['vezir', 'kraliçe taşı', 'en güçlü taş'],
  },
};

/** Same foot as the rook; the pearls on the crown make it the queen. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [4.4, 6.4, 0],
          [8.6, 9.8, 0],
          [12, 4.2, 0],
          [15.4, 9.8, 0],
          [19.6, 6.4, 0],
          [16.6, 14, 0.6],
          [17.4, 18.2, 0],
          [6.6, 18.2, 0],
          [7.4, 14, 0.6],
        ],
        evenRadius(p, 1),
      ),
    ],
    solid: [circle(4.4, 6.2, 1.7), circle(12, 3.7, 1.7), circle(19.6, 6.2, 1.7)],
    lines: [ground(p, 3.6, 20.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chess queen', 'queen', 'chess', 'chess piece', 'board game', 'chessman', 'play chess',
    'strongest piece', 'piece with a crown', 'queen sacrifice', 'queens gambit', 'promote a pawn',
    'chess move', 'mind game', 'chess puzzle', 'white queen', 'black queen', 'power move',
    'chess opening', 'next to the king', 'moves any direction', 'lost my queen',
    'worth nine points', 'checkmate threat', 'spiky crown piece', 'female boss', 'chess lessons',
    'grandmaster', 'most valuable piece', 'chess tournament', 'queening',
  ],
  tr: [
    'vezir', 'satranç veziri', 'satranç', 'satranç taşı', 'kraliçe', 'taçlı taş', 'satranç oyunu',
    'satranç oyna', 'güçlü taş', 'en güçlü taş', 'vezir fedası', 'piyon vezir oldu',
    'vezir hamlesi', 'satranç kulübü', 'zekâ oyunu', 'beyaz vezir', 'siyah vezir',
    'her yöne giden taş', 'satranç açılışı', 'satranç bulmacası', 'şahın yanındaki taş',
    'oyunun en kuvvetlisi', 'hem çapraz hem düz giden', 'tepesi sivri taçlı', 'vezirimi kaptırdım',
    'ferz', 'kiş mat', 'sadrazam', 'quinn', 'satranç dersi', 'satranç turnuvası', 'veziri kurtar',
    'dokuz puanlık taş', 'tahtanın kraliçesi', 'kadın lider', 'çoban matı',
  ],
};
