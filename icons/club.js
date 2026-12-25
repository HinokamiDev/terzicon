import { round } from '#draw';

export const about = {
  name: { en: 'Club', tr: 'Sinek (iskambil)' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['clubs', 'club suit', 'card suit'],
    tr: ['sinek', 'ispati', 'sinek ası'],
  },
};

const R = 4.7;
const TOP = [12, 6.7];
const SIDE = [6.8, 13.6];

// Where the top leaf meets the left one, with the notch rounded a little.
const dx = SIDE[0] - TOP[0];
const dy = SIDE[1] - TOP[1];
const reach = Math.hypot(dx, dy);
const h = Math.sqrt(R * R - (reach * reach) / 4) / reach;
const notch = [(TOP[0] + SIDE[0]) / 2 + h * dy * -1, (TOP[1] + SIDE[1]) / 2 + h * dx];
const along = ([x, y], turn) => {
  const angle = Math.atan2(notch[1] - y, notch[0] - x) + turn;
  return [x + R * Math.cos(angle), y + R * Math.sin(angle)].map(round);
};
const upper = along(TOP, 0.22);
const lower = along(SIDE, -0.22);
const mirrored = ([x, y]) => `${round(24 - x)} ${y}`;

/** Three leaves with one outline, and the stem of the spade. */
export function draw() {
  const arc = `A${R} ${R} 0 1 1`;
  return {
    body: [
      `M${upper.join(' ')}${arc} ${mirrored(upper)}Q${mirrored(notch.map(round))} ${mirrored(lower)}` +
        `${arc} 13.4 17H10.6${arc} ${lower.join(' ')}Q${notch.map(round).join(' ')} ${upper.join(' ')}z`,
    ],
    solid: ['M10.8 16H13.2C13.3 18.8 14.2 20.6 16.2 22H7.8C9.8 20.6 10.7 18.8 10.8 16z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clubs', 'club suit', 'playing cards', 'card suit', 'black suit', 'card game', 'ace of clubs',
    'king of clubs', 'two of clubs', 'deck of cards', 'bridge game', 'suit symbol',
    'three leaf shape', 'clover on a card', 'poker suit', 'three round leaves', 'solitaire',
    'rummy', 'black clover shape', 'the other black suit', 'lets play cards', 'queen of clubs',
    'jack of clubs', 'hearts and spades game', 'casino cards', 'blackjack', 'trump suit',
    'three blobs and a stem', 'trefoil', 'whist',
  ],
  tr: [
    'sinek', 'ispati', 'sinek kâğıdı', 'iskambil sineği', 'oyun kâğıdı', 'kart oyunu', 'sinek ası',
    'sinek ikilisi', 'sinek papazı', 'üç yuvarlak yaprak', 'iskambil', 'poker', 'briç', 'pişti',
    'kart simgesi', 'iskambil işareti', 'kâğıt destesi', 'yoncalı kart', 'siyah kart', 'koz sinek',
    'kâğıt oynayalım mı', 'batak', 'king oyunu', 'üç toplu siyah şekil', 'yonca gibi siyah işaret',
    'maça değil öbür siyah', 'sinek kızı', 'sinek valesi', 'sinek onlusu', 'blöf', 'kart falı',
    'sinekten el', 'desteden siyah kart', 'kumarhane kartı',
  ],
};
