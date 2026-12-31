import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Simit', tr: 'Simit' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['turkish bagel', 'sesame ring', 'bagel', 'sesame bread'],
    tr: ['gevrek', 'susamlı simit', 'sokak simidi', 'simitçi'],
  },
};

const [X, Y] = [9.2, 9.6];
/** Sesame seed, wound the other way round so that it cuts a hole. */
const seed = (deg, r, turn, s) => {
  const a = (deg * Math.PI) / 180;
  const u = a + turn;
  const q = (k, w) =>
    `${round(X + r * Math.cos(a) + s * (k * Math.cos(u) - w * Math.sin(u)))} ${round(Y + r * Math.sin(a) + s * (k * Math.sin(u) + w * Math.cos(u)))}`;
  return `M${q(-1.2, 0)}C${q(-0.6, 0.5)} ${q(-0.1, 0.75)} ${q(0.4, 0.75)}C${q(1.35, 0.75)} ${q(1.35, -0.75)} ${q(0.4, -0.75)}C${q(-0.1, -0.75)} ${q(-0.6, -0.5)} ${q(-1.2, 0)}z`;
};
const GLASS =
  'M13 5.4H22C22 8.6 20.8 9.4 20.8 11.4C20.8 13.4 22.2 13.8 22.2 15.8C22.2 17.4 21 18.5 19.2 18.5H15.8C14 18.5 12.8 17.4 12.8 15.8C12.8 13.8 14.2 13.4 14.2 11.4C14.2 9.4 13 8.6 13 5.4z';

const TEA =
  'M13.9 9.6H21.1C20.9 10.1 20.8 10.7 20.8 11.4C20.8 13.4 22.2 13.8 22.2 15.8C22.2 17.4 21 18.5 19.2 18.5H15.8C14 18.5 12.8 17.4 12.8 15.8C12.8 13.8 14.2 13.4 14.2 11.4C14.2 10.7 14.1 10.1 13.9 9.6z';

const SMALL_GLASS = ['M13 5.4H22C22 6.4 21.9 7 21.7 7.6H13.3C13.1 7 13 6.4 13 5.4z', TEA];

/** Simit and its tea: the waisted glass says which ring this is. */
export function draw(p) {
  const seeds = p.simple
    ? [
        [95, 0.9],
        [150, 2.1],
        [205, 0.9],
        [260, 2.1],
      ]
    : [
        [92, 1],
        [130, 2.2],
        [168, 0.9],
        [206, 2.1],
        [246, 1],
      ];
  return {
    solid: [
      `M${X - 7.2} ${Y}A7.2 7.2 0 0 1 ${X + 4.12} 3.7H11.4V7.1A3.3 3.3 0 1 0 12.3 10.7C12.5 13 11.2 13.6 11.2 16.5A7.2 7.2 0 0 1 ${X - 7.2} ${Y}z` +
        seeds.map(([d, t]) => seed(d, 5.2, t, p.simple ? 1.15 : 0.92)).join(''),
      ...(p.simple ? SMALL_GLASS : [TEA]),
    ],
    body: p.simple ? null : [GLASS],
    lines: [
      `M${round(12.2 + capInset(p))} ${round(22 - p.weight / 2)}H${round(22.6 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'simit bread', 'turkish simit', 'bread ring', 'sesame bagel', 'ring shaped bread',
    'bread with sesame', 'turkish breakfast', 'turkish street food', 'contains sesame',
    'sesame allergy', 'twisted bread ring', 'istanbul street food', 'bakery', 'savory ring',
    'koulouri', 'circular bread', 'bagel shop', 'bread with a hole', 'crunchy ring',
    'turkish tea snack', 'street cart bread', 'sesame covered ring', 'round bread with seeds',
    'istanbul seagull snack', 'turkish pretzel', 'hoop shaped bread', 'tea time bread ring',
  ],
  tr: [
    'simitler', 'taze simit', 'sıcak simit', 'çıtır simit', 'izmir gevreği', 'ankara simidi',
    'halka ekmek', 'susamlı halka', 'susamlı ekmek', 'simit peynir', 'simit çay', 'sokak lezzeti',
    'seyyar simitçi', 'fırından simit', 'sabah simidi', 'martıya simit atmak', 'susam içerir',
    'poğaça simit', 'çayın yanında yenen', 'susam kaplı halka', 'halka şeklinde ekmek',
    'vapurda martıya atılan', 'camekanlı arabada satılan', 'kahvaltıda çay peynir',
    'sabah fırından alınan', 'kumru ve boyoz yanında', 'simit sarayı', 'tepside satılan halka',
    'çıtır halka', 'ortası delik ekmek', 'üstü taneli hamur',
  ],
};
