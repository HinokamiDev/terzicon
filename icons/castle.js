import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Castle', tr: 'Kale' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['fort', 'historic site', 'palace', 'fortress'],
    tr: ['şato', 'tarihi yer', 'hisar', 'sur'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3],
          [6, 3],
          [6, 6.4, 0],
          [9.6, 6.4, 0],
          [9.6, 3],
          [14.4, 3],
          [14.4, 6.4, 0],
          [18, 6.4, 0],
          [18, 3],
          [22, 3],
          [22, 21.4],
          [2, 21.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    dots: ['M9.4 21.4V16A2.6 2.6 0 0 1 14.6 16V21.4z'],
    details: p.simple ? null : ['M2 10.6H22'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'castle', 'fortress', 'palace', 'stronghold', 'chateau', 'towers', 'medieval', 'citadel',
    'fairytale castle', 'royal', 'fort', 'historic site', 'where the princess lives',
    'king lives here', 'old stone building on hill', 'knights', 'moat', 'drawbridge', 'siege',
    'ruins tour', 'turrets', 'chess rook', 'defend the tower',
  ],
  tr: [
    'şato', 'kale', 'saray', 'hisar', 'burçlu yapı', 'masal şatosu', 'tarihi yapı', 'ortaçağ',
    'kuleli bina', 'surlar', 'gezilecek tarihi yer', 'kraliyet', 'fetih', 'strateji oyunu kalesi',
    'turistik kale', 'prensesin yaşadığı yer', 'kralın oturduğu yer', 'taştan kuleli yapı',
    'tepedeki eski taş yapı', 'kumdan yapılan', 'burç', 'hisarlık', 'kaleye çıkmak',
    'rumeli hisarı', 'hendekli yapı', 'kuşatma', 'müze ve ören yeri', 'şatoda düğün', 'kaleiçi',
    'satranç kalesi',
  ],
};
