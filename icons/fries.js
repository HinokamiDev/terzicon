import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Fries', tr: 'Patates kızartması' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['french fries', 'chips', 'side dish', 'fast food'],
    tr: ['patates', 'yan ürün', 'hazır yemek', 'çıtır'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3.6, 10.4],
          [8, 11, 0],
          [12, 12.6, 0],
          [16, 11, 0],
          [20.4, 10.4],
          [18.6, 22],
          [5.4, 22],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    solid: [
      [4.6, 4.6, 9],
      [7.9, 2, 9.8],
      [11.2, 3.4, 11],
      [14.5, 2, 9.8],
      [17.6, 4.6, 9],
    ].map(([x, y, b]) =>
      path(
        [
          [x, y],
          [x + 2.1, y],
          [x + 2.1, b, 0],
          [x, b, 0],
        ],
        evenRadius(p, 0.4),
      ),
    ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'french fried potatoes', 'potato chips', 'potato wedges', 'add fries', 'large fries',
    'side of chips', 'sticks in red box', 'snack', 'sides menu', 'crispy potatoes', 'with ketchup',
    'deep fried', 'chip shop', 'burger side', 'skinny fries', 'curly fries', 'frites',
    'kids meal fries', 'junk food', 'extra portion potatoes',
  ],
  tr: [
    'kızarmış patates', 'parmak patates', 'külahta patates', 'kutuda çubuk patates', 'cips patates',
    'yanında patates', 'porsiyon patates', 'büyük boy patates', 'menüye patates ekle',
    'atıştırmalık', 'ara sıcak', 'çocuk menüsü patates', 'burger yanı',
    'kırmızı kutuda sarı çubuklar', 'elma dilim patates', 'baharatlı patates', 'patates tava',
    'sıcak çıtır lezzet', 'fritöz', 'abur cubur', 'ketçapla yenen', 'hamburgerci', 'yan lezzetler',
    'ekstra patates istiyorum', 'kızartma sepeti', 'acıktım kızartma',
  ],
};
