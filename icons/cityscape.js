import { capInset, evenRadius, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Cityscape', tr: 'Şehir manzarası' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['skyline', 'city', 'downtown', 'metropolis'],
    tr: ['şehir', 'kent', 'şehir silueti', 'gökdelenler'],
  },
};

/** Three towers of different heights with different roofs. */
export function draw(p) {
  const rows = p.simple ? [10, 14.6] : [9.4, 13, 16.6];
  const windows = rows.map((y) => path(rect(10.8, y - 0.8, 2.4, 1.6), noRadius(p)));
  return {
    body: [
      path(
        [
          [2, 11],
          [7.4, 11, 0],
          [7.4, 4.8],
          [16.6, 4.8],
          [16.6, 10.6, 0],
          [22, 7.8],
          [22, 22, 0.4],
          [2, 22, 0.4],
        ],
        evenRadius(p, 0.9),
      ),
    ],
    details: ['M8.4 10V21M15.6 10V21'],
    lines: [`M12 5.4V${round(1.8 + capInset(p))}`],
    dots: windows,
    // Filled, the middle tower keeps its full width and the air comes off its neighbors.
    selected: {
      details: null,
      dots: [...windows, 'M5.6 2H7.4V24H5.6z', 'M16.6 2H18.4V24H16.6z'],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cityscape', 'skyline', 'city', 'town', 'skyscrapers', 'urban', 'metropolis', 'downtown',
    'city view', 'city guide', 'select city', 'city life', 'big city', 'city break',
    'business district', 'high rise buildings', 'row of buildings', 'tall and short buildings',
    'apartment blocks', 'your city', 'choose your town', 'municipality', 'city center', 'new york',
    'office towers', 'change location city',
  ],
  tr: [
    'şehir manzarası', 'şehir', 'kent', 'siluet', 'gökdelenler', 'şehir silueti', 'metropol',
    'büyükşehir', 'il seç', 'şehir seç', 'şehir rehberi', 'şehir hayatı', 'şehir merkezi',
    'kentsel', 'şehir turu', 'yüksek binalar', 'plaza bölgesi', 'yan yana binalar',
    'farklı boyda apartmanlar', 'apartmanlar', 'iş merkezleri', 'bulunduğun il', 'ilini seç',
    'istanbul', 'yaşadığın yer', 'şehir içi', 'belediye', 'emlak bölgesi', 'kalabalık yer',
    'binaların silueti', 'şehir kaçamağı',
  ],
};
