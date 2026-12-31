import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Cigarette', tr: 'Sigara' },
  topic: 'Health',
  sectors: ['travel', 'health'],
  words: { en: ['smoke', 'cig', 'tobacco'], tr: ['tütün', 'yanan sigara', 'izmarit'] },
};

export function draw(p) {
  const whole = path(rect(2, 14.8, 20, 6.2), evenRadius(p, 1));
  return {
    body: [whole],
    // The filter is filled; the smoke rises from the other end.
    solid: [
      path(
        [
          [2, 14.8],
          [8.4, 14.8, 0],
          [8.4, 21, 0],
          [2, 21],
        ],
        evenRadius(p, 1),
      ),
    ],
    lines: ['M19.6 11.6C19.6 7.4 13.8 9.4 13.8 5.8C13.8 4.4 14.8 3.4 16.4 3.2'],
    selected: { solid: null, details: ['M8.4 13V23'] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cigarette', 'smoking', 'smoking area', 'smoking allowed', 'nicotine', 'smoke break',
    'quit smoking', 'smoking room', 'ashtray', 'lit cigarette', 'pack a day', 'smoking corner',
    'smoker friendly', 'designated smoking area', 'smoking balcony', 'burning stick with smoke',
    'filter tip', 'light one up', 'tobacco shop', 'white stick orange end', 'stick with filter',
    'light up outside', 'puff', 'cigarette butt',
  ],
  tr: [
    'sigara', 'sigara içilir', 'sigara içme alanı', 'duman', 'sigara molası', 'sigara odası',
    'içilebilir alan', 'nikotin', 'sigarayı bırak', 'dumanlı', 'tütün ürünü', 'sigara bölümü',
    'küllük', 'sigara paketi', 'balkonda sigara', 'sigara tiryakisi', 'bir sigara yakmak',
    'ucu dumanlı çubuk', 'sigara içmek', 'sigara içen', 'filtreli çubuk', 'tüttürmek',
    'tekel bayii', 'bir dal', 'sigarayı bırakma', 'kül olan çubuk', 'paketten bir tane',
    'dumanı tüten', 'içilen tütün', 'ağızdaki çubuk',
  ],
};
