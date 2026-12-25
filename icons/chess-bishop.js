import { circle, ground } from '#draw';

export const about = {
  name: { en: 'Chess bishop', tr: 'Satranç fili' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['bishop piece', 'diagonal piece', 'chessman'],
    tr: ['fil', 'fil taşı', 'çapraz giden taş'],
  },
};

/** Same foot as the rook; the slit in the mitre makes it the bishop. */
export function draw(p) {
  return {
    body: [
      'M12 4C14.6 5.6 18 8.4 18 11.8C18 13.8 17 15 16 15.8L17.4 18.2H6.6L8 15.8C7 15 6 13.8 6 11.8C6 8.4 9.4 5.6 12 4z',
    ],
    details: ['M16 7L12 11.4'],
    cutouts: ['M17.4 5.4L12 11.4'],
    solid: [circle(12, 3.4, 1.6)],
    lines: [ground(p, 3.6, 20.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bishop', 'chess bishop', 'chess', 'chess piece', 'diagonal move', 'moves diagonally',
    'board game', 'strategy game', 'chess tournament', 'piece with a slit', 'pointed hat piece',
    'bishop pair', 'make a move', 'chess set', 'chess game online', 'white bishop', 'black bishop',
    'learn chess', 'the one that goes slanted', 'piece next to the king',
    'piece next to the knight', 'notch in its head', 'mitre shape', 'fianchetto',
    'stays on one color', 'chess club', 'chess lessons', 'clergy piece', 'how to set the board',
    'pin the knight',
  ],
  tr: [
    'fil', 'satranç fili', 'satranç', 'satranç taşı', 'çapraz giden taş', 'çapraz hamle',
    'fil hamlesi', 'satranç oyunu', 'yarıklı taş', 'sivri başlı taş', 'piskopos taşı', 'masa oyunu',
    'satranç turnuvası', 'hamle yap', 'beyaz fil', 'siyah fil', 'fil çifti', 'satranç öğren',
    'satranç takımı', 'çapraz oynayan hangisi', 'satranç bilmiyorum öğreneceğim',
    'atın yanındaki taş', 'şah ve vezirin yanındaki', 'tepesi çentikli taş',
    'başı kesik gibi duran', 'bişop', 'satranç kursu', 'taşların dizilişi', 'açmaz',
    'ingiliz açılışı', 'piskopos', 'rahip şapkası', 'satranç kulübü', 'çaprazdan saldırmak',
  ],
};
