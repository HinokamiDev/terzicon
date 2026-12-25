import { capInset, evenRadius, ground, path, round } from '#draw';

export const about = {
  name: { en: 'Chess king', tr: 'Satranç şahı' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['king piece', 'checkmate', 'royal piece'],
    tr: ['şah', 'kral taşı', 'şah mat'],
  },
};

/** Same foot as the rook; the cross on top makes it the king. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [4.8, 8.4, 1.4],
          [19.2, 8.4, 1.4],
          [16.4, 14, 0.6],
          [17.4, 18.2, 0],
          [6.6, 18.2, 0],
          [7.6, 14, 0.6],
        ],
        evenRadius(p, 1),
      ),
    ],
    lines: [
      `M12 ${round(2 + capInset(p))}V9.2M${round(9 + capInset(p))} 5H${round(15 - capInset(p))}`,
      ground(p, 3.6, 20.4),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chess king', 'king', 'checkmate', 'chess', 'chess piece', 'check', 'stalemate', 'board game',
    'leader', 'royal piece', 'chess club', 'cross on top', 'tallest chess piece',
    'protect the king', 'game over in chess', 'most important piece', 'king and queen',
    'strategy game', 'chess lessons', 'moves one square', 'castling', 'lose it and lose',
    'in check', 'tip over the king', 'resign the game', 'chess tournament',
    'piece beside the queen', 'crown with a cross', 'endgame', 'chess coach', 'wooden king',
  ],
  tr: [
    'şah', 'satranç şahı', 'satranç', 'satranç taşı', 'kral', 'mat', 'şah çekmek', 'şah mat',
    'en önemli taş', 'haçlı taş', 'tepesinde haç olan taş', 'lider', 'satranç kulübü', 'kral taşı',
    'şahı korumak', 'pat', 'oyunun sonu', 'beyaz şah', 'siyah şah', 'rok atmak', 'satranç takımı',
    'padişah taşı', 'satrançtaki kral', 'tek kare ilerleyen taş', 'tahtanın en uzun taşı',
    'oyunu kaybettim mat oldum', 'şah çekildi', 'kralı devirmek', 'hamle sırası', 'satranç kursu',
    'satranç turnuvası', 'kral devrildi', 'vezirin yanındaki taş', 'yenilirse oyun biter',
  ],
};
