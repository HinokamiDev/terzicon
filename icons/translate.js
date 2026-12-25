import { evenRadius, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Translate', tr: 'Çeviri' },
  topic: 'Software and work',
  sectors: ['software', 'travel'],
  words: {
    en: ['translation', 'translator', 'interpreter', 'two languages'],
    tr: ['çevir', 'tercüme', 'çevirmen', 'iki dil'],
  },
};

const A = [
  [7, 4.9],
  [8.8, 4.9],
  [11, 10.4],
  [9.4, 10.4],
  [9, 9.4],
  [6.8, 9.4],
  [6.4, 10.4],
  [4.8, 10.4],
];

// White katakana in the filled bubble. It runs the other way round, which cuts it out.
const SU = [
  [0.3, 0],
  [0.3, 1.4],
  [3.37, 1.4],
  [-0.2, 5.12],
  [0.8, 6.08],
  [3.18, 3.6],
  [5.5, 6.1],
  [6.5, 5.1],
  [4.15, 2.59],
  [5.7, 1],
  [5.7, 0],
];

export function draw(p) {
  const soft = evenRadius(p, 2);
  const bubble = [
    [11.8, 11.6],
    [22, 11.6],
    [22, 20.4],
    [20.4, 20.4, 0.2],
    [20.4, 22.7, 0.2],
    [17.4, 20.4, 0.2],
    [11.8, 20.4],
  ];
  return {
    // The same thing said in two scripts.
    body: [
      path(
        [
          [2, 2],
          [14.8, 2],
          [14.8, 13.4],
          [8, 13.4, 0.2],
          [4.4, 16.6, 0.2],
          [4.4, 13.4, 0.2],
          [2, 13.4],
        ],
        soft,
      ),
    ],
    dots: [path(A, noRadius(p)) + 'M7.9 6.8L7.2 8.1H8.6z'],
    gap: ['M10.2 24V10H24V24z'],
    solid: [
      path(bubble, soft) +
        path(
          SU.map(([x, y]) => [round(13.9 + x * 0.95), round(13.1 + y * 0.95)]),
          noRadius(p),
        ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'translate this', 'translate page', 'translate message', 'see translation', 'auto translate',
    'two speech bubbles with letters', 'letter and japanese character', 'foreign language',
    'what does this mean', 'language app', 'translated by ai', 'show original', 'translate review',
    'speak with foreigners', 'localization', 'bilingual', 'i do not understand this',
    'i do not speak english', 'a and chinese letter', 'sworn translation', 'translation agency',
    'certified translation', 'google translate', 'turn into spanish',
    'from one language to another', 'multilingual', 'i18n', 'translate a document',
  ],
  tr: [
    'bunu çevir', 'sayfayı çevir', 'mesajı çevir', 'çeviriyi gör', 'otomatik çeviri',
    'harfli iki balon', 'yabancı dil', 'bu ne demek', 'türkçeye çevir', 'ingilizceye çevir',
    'çeviri uygulaması', 'yorumu çevir', 'aslını göster', 'yabancıyla konuş', 'tercüman',
    'simultane çeviri', 'turistle anlaşmak', 'yerelleştirme', 'yazıyı anlamıyorum',
    'ingilizcem yok', 'turist soru soruyor', 'a harfi ve çince harf', 'tercüme bürosu',
    'yeminli tercüman', 'noter onaylı çeviri', 'mütercim', 'dilmaç', 'translet', 'google çeviri',
    'diplomamı çevirtmek', 'almancaya çevir', 'hangi dilden hangi dile', 'belge tercümesi',
  ],
};
