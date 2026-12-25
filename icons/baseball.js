import { circle, rotatePath } from '#draw';

export const about = {
  name: { en: 'Baseball', tr: 'Beyzbol' },
  topic: 'Games and culture',
  sectors: ['books', 'baby'],
  words: {
    en: ['bat and ball', 'baseball bat', 'softball'],
    tr: ['beyzbol sopası', 'sopa ve top', 'softbol'],
  },
};

export function draw() {
  return {
    body: [circle(17.4, 17.4, 4.4)],
    // The bat, drawn upright and turned.
    solid: [
      rotatePath(
        'M9.2 1.6C9.2 -0.6 10.2 -1.6 12 -1.6C13.8 -1.6 14.8 -0.6 14.8 1.6C14.8 8 13.2 12 13.2 21.4C14 21.8 14.4 22.4 14.4 23.2C14.4 24.4 13.4 25 12 25C10.6 25 9.6 24.4 9.6 23.2C9.6 22.4 10 21.8 10.8 21.4C10.8 12 9.2 8 9.2 1.6z',
        45,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'baseball', 'pitcher', 'home run', 'innings', 'ball game', 'american sport', 'batter',
    'strike out', 'hit the ball', 'swing the bat', 'batting practice', 'baseball game',
    'little league', 'catcher', 'wooden bat', 'batting cage', 'white ball with red stitches', 'mlb',
    'world series', 'diamond field', 'umpire', 'run the bases', 'curveball', 'fastball',
    'strike three', 'dugout', 'nine innings', 'batting average',
  ],
  tr: [
    'beyzbol topu', 'sopayla oynanan oyun', 'amerikan sporu', 'atıcı', 'vurucu', 'beyzbol maçı',
    'beyzbol oynamak', 'tahta sopa', 'topa sopayla vurmak', 'beyzbol takımı', 'beyzbol eldiveni',
    'sayı koşusu', 'beyzbol sahası', 'beyzbol sopası fiyatı', 'topu ıskalamak',
    'amerikan filmlerindeki sopalı oyun', 'tahta sopayla vurulan top', 'dikişli beyaz top',
    'kırmızı dikişli top', 'çelik çomak gibi', 'bezbol', 'beysbol', 'beyzıbol', 'houmran',
    'kep takan sporcular', 'atılan topa vur', 'yakalayıcı', 'kaleye koş', 'dokuz kişilik takım',
  ],
};
