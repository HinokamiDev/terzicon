import { circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Ring', tr: 'Yüzük' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['wedding ring', 'engagement', 'proposal', 'wedding'],
    tr: ['alyans', 'tektaş', 'nişan', 'evlilik teklifi', 'düğün'],
  },
};

export function draw(p) {
  return {
    lines: [circle(12, 15, round(7 - p.weight / 2))],
    body: [
      path(
        [
          [8.6, 1.8],
          [15.4, 1.8],
          [17.8, 4.8],
          [12, 10.2],
          [6.2, 4.8],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    gap: [],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'diamond ring', 'diamond', 'engagement ring', 'jewellery', 'jewelry', 'jeweller', 'gold ring',
    'silver ring', 'ring size', 'marry me', 'will you marry me', 'getting married', 'marriage',
    'band', 'wedding band', 'worn on finger', 'circle with a stone', 'gemstone', 'anniversary gift',
    'bridal', 'solitaire',
  ],
  tr: [
    'taşlı yüzük', 'pırlanta yüzük', 'pırlanta', 'elmas', 'elmas yüzük', 'nişan yüzüğü',
    'evlilik yüzüğü', 'söz yüzüğü', 'parmağa takılan', 'parmak takısı', 'takı', 'mücevher',
    'kuyumcu', 'altın yüzük', 'gümüş yüzük', 'evlenme teklifi edeceğim', 'benimle evlenir misin',
    'evleniyoruz', 'nikâh', 'söz kesmek', 'evlilik', 'yüzük ölçüsü', 'yüzük kaç beden',
    'üstünde taş olan halka', 'sevgilime hediye', 'beştaş', 'yıl dönümü hediyesi',
  ],
};
