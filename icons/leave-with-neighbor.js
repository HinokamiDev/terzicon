import { capInset, circle, line, maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Leave with neighbor', tr: 'Komşuya bırak' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['leave with neighbour', 'neighbor', 'next door', 'not at home', 'drop off'],
    tr: ['evde yoksam', 'yan komşu', 'komşu alsın'],
  },
};

/** A door with a package in front of it. */
export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 13, 9.4, 9), maxRadius(p, 1.2))],
    lines: [
      line(
        [
          [8 + half, 10.4],
          [8 + half, 2 + half],
          [20 - half, 2 + half],
          [20 - half, 22 - half],
        ],
        maxRadius(p, 2),
      ),
      `M14 ${22 - half}H${round(22 - capInset(p))}`,
    ],
    solid: [circle(16, 12.4, 1.3)],
    details: ['M6.7 13V16.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'leave with a neighbour', 'next door', 'house next door', 'neighbours', 'im not home',
    'nobody home', 'im at work', 'someone else can collect', 'leave with doorman',
    'leave with security', 'safe place delivery', 'alternative delivery', 'delivery instructions',
    'delivery preference', 'delivery note', 'missed delivery', 'missed the courier',
    'leave it on the porch', 'dont ring the bell', 'who will take my parcel',
    'give it to next door',
  ],
  tr: [
    'evde kimse yok', 'evde değilim', 'işteyim teslim alamam', 'paketi komşuma verin',
    'yan daireye bırak', 'alt kata bırak', 'kapıcıya bırak', 'apartman görevlisine bırak',
    'güvenliğe bırak', 'site güvenliği', 'bakkala bırak', 'başkası teslim alsın',
    'benim yerime alsınlar', 'alternatif teslimat', 'alternatif teslimat adresi',
    'kargom geldi ben yokum', 'kurye geldi yoktum', 'zili çalma', 'paspasın üstüne bırak',
    'teslimat tercihi', 'teslimat notu', 'yan komşu', 'bitişik ev', 'konu komşu', 'emanet bırak',
    'kargoyu kim alacak',
  ],
};
