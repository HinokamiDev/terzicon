import { evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Candle', tr: 'Mum' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['scented candle', 'candlelight', 'decor'],
    tr: ['kokulu mum', 'alev', 'mum ışığı', 'dekorasyon'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [7.4, 10.4],
          [16.6, 10.4],
          [16.6, 21, 0],
          [7.4, 21, 0],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    solid: ['M12 1.6C12 1.6 14.6 4.2 14.6 5.9A2.6 2.6 0 0 1 9.4 5.9C9.4 4.2 12 1.6 12 1.6z'],
    lines: ['M12 8V10.4', ground(p, 4, 20)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'blow it out', 'make a wish', 'wick', 'melting wax', 'romantic dinner', 'home fragrance',
    'light in the dark', 'in memory of', 'relaxing scent', 'candle holder', 'tea light',
    'condolences', 'candle', 'candlelight', 'flame', 'wax', 'scented candle', 'memorial', 'vigil',
    'romantic', 'birthday candle', 'decoration', 'power outage', 'remembrance',
  ],
  tr: [
    'elektrik gidince yakılan', 'karanlıkta yakılan', 'fitilli', 'eriyen', 'oda kokusu',
    'romantik yemek', 'yemek masası süsü', 'kandil', 'şamdan', 'pasta mumu', 'üfleyip dilek tut',
    'dua et', 'anısına', 'başsağlığı', 'rahatlatıcı koku', 'mum', 'yanan mum', 'mum ışığı',
    'alevli mum', 'kokulu mum', 'anma', 'dilek mumu', 'elektrik kesintisi', 'romantik akşam',
    'doğum günü mumu', 'mum üfle', 'huzur', 'dekoratif mum', 'saygı duruşu', 'balmumu',
  ],
};
