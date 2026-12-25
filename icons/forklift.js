import { capInset, circle, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Forklift', tr: 'Forklift' },
  topic: 'Vans and cargo',
  sectors: ['logistics'],
  words: {
    en: ['lift truck', 'warehouse handling', 'loading'],
    tr: ['istif makinesi', 'depo içi taşıma', 'yükleme boşaltma'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 11, 0.8],
          [8, 11, 0.4],
          [10, 13.6, 0.4],
          [13.4, 13.6],
          [13.4, 18.6],
          [2, 18.6],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    lines: [
      line(
        [
          [4.6, 11],
          [4.6, 3 + p.weight / 2],
          [10.2, 3 + p.weight / 2],
          [12.6, 13.6],
        ],
        evenRadius(p, 0.8),
      ),
      line(
        [
          [16, 3 + capInset(p)],
          [16, 20.6],
          [22 - capInset(p), 20.6],
        ],
        evenRadius(p, 0.8),
      ),
      ...[5.6, 11].map((x) => circle(x, 19, round(2.8 - p.weight / 2))),
    ],
    gap: [circle(5.6, 19, 3.7), circle(11, 19, 3.7)],
    solid: [path(rect(17.8, 12.4, 4.2, 6), evenRadius(p, 0.8))],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lift truck', 'pallet', 'warehouse', 'logistics', 'loading', 'industrial vehicle', 'fork truck',
    'freight handling', 'stacker', 'factory', 'material handling', 'forklift license',
    'forklift rental', 'two metal prongs', 'truck that lifts pallets', 'fork lift driver',
    'pallet jack', 'reach truck', 'unload the lorry', 'too heavy to lift', 'loading dock',
    'yellow warehouse truck', 'forklift operator jobs',
  ],
  tr: [
    'forklift', 'istif makinesi', 'yük kaldırma aracı', 'palet taşıma', 'depo aracı', 'lojistik',
    'ambar', 'palet kaldır', 'endüstriyel araç', 'sanayi', 'yükleme boşaltma', 'depo operasyonu',
    'ağır yük', 'çatallı araç', 'fabrika taşıma', 'foklift', 'forklif', 'forklift ehliyeti',
    'forklift kiralama', 'forklift operatörü', 'önünde iki demir çatal', 'koli kaldıran makine',
    'malı rafa çıkaran araç', 'transpalet', 'tır boşaltmak', 'akülü forklift', 'operatör aranıyor',
    'depodaki sarı araç', 'ağır koliyi taşıyamıyorum', 'nakliye deposu',
  ],
};
