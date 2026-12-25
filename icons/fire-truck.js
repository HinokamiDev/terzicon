import { capInset, circle, evenRadius, path, rect, round, wheels } from '#draw';

export const about = {
  name: { en: 'Fire truck', tr: 'İtfaiye aracı' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['fire engine', 'fire brigade', 'fire department', 'ladder truck'],
    tr: ['itfaiye', 'itfaiye arabası', 'itfaiye kamyonu'],
  },
};

export function draw(p) {
  const axles = [
    [7, 18.8],
    [17, 18.8],
  ];
  const rungs = p.simple ? [6, 10] : [5, 8, 11];
  return {
    body: [
      path(
        [
          [2, 9.4],
          [18.4, 9.4],
          [22, 13.8],
          [22, 19],
          [2, 19],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M14 9.4V14.2H22'],
    lines: wheels(p, axles, 3).lines,
    // One unit of air closes at 16 px.
    gap: axles.map(([x, y]) => circle(x, y - 0.2, 4.2)),
    fineLines: [
      `M${round(2 + capInset(p) * 0.65)} 2.7H14.4M${round(2 + capInset(p) * 0.65)} 6.5H14.4`,
      ...rungs.map((x) => `M${x} 2.7V6.5`),
    ],
    solid: [path(rect(16.2, 5.2, 3.2, 2.6), evenRadius(p, 0.9))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fire truck', 'firefighters', 'emergency vehicle', 'rescue', 'red truck', 'truck with a ladder',
    'there is a fire', 'call the fire department', 'fireman', 'put out the fire',
    'cat stuck in a tree', 'building on fire', 'fire station', 'engine with a siren', 'fire rescue',
    'house is on fire', '911', '999', 'big red vehicle', 'truck with a hose', 'sprays water',
    'fire crew', 'firehouse', 'fire chief', 'ladder company', 'kids red toy truck',
    'hook and ladder',
  ],
  tr: [
    'itfaiye aracı', 'kırmızı kamyon', 'yangın söndürme aracı', 'yangın var', 'merdivenli araç',
    'itfaiyeci', 'yangın ihbarı', 'acil durum aracı', 'itfaiyeyi ara', 'yangına giden kamyon',
    'itfaiye istasyonu', 'kurtarma ekibi', 'ağaçta mahsur kalan kedi', 'merdivenli kamyon',
    'yangına müdahale', 'bina yanıyor', 'itfaiye eri', 'evden dumanlar çıkıyor', '110', 'tulumbacı',
    'tulumba', 'itfaye', 'sirenli kırmızı araba', 'üstünde merdiven olan kamyon', 'hortumlu kamyon',
    'su sıkan araba', 'yangın yerine yetişmek', 'arazöz', 'orman yangını ekibi',
    'asansörde mahsur kaldım', 'yangın ekipleri', 'sepetli itfaiye', 'sirenle geçen kamyon',
  ],
};
