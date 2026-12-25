import { line, noRadius, smallCar } from '#draw';

export const about = {
  name: { en: 'Used car', tr: 'İkinci el' },
  label: { en: 'Used cars', tr: 'İkinci el araç' },
  topic: 'Vehicles',
  sectors: ['electronics', 'automotive'],
  words: {
    en: ['second hand', 'trade in', 'used cars'],
    tr: ['ikinci el', '2. el', 'takas', 'araç takas'],
  },
};

export function draw(p) {
  return {
    lines: [
      'M3.4 10.2A8.8 8.8 0 0 1 19.4 7.2',
      'M20.6 13.8A8.8 8.8 0 0 1 4.6 16.8',
      line(
        [
          [20.1, 3.1],
          [19.9, 7.6],
          [15.4, 7.4],
        ],
        noRadius(p),
      ),
      line(
        [
          [3.9, 20.9],
          [4.1, 16.4],
          [8.6, 16.6],
        ],
        noRadius(p),
      ),
    ],
    solid: [
      p.simple ? smallCar(p, 6.9, 7.4, 0.51, { windshield: 0 }) : smallCar(p, 6.8, 7.3, 0.52),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'used car', 'second hand', 'pre owned', 'second hand car', 'trade in', 'used vehicle',
    'sell my car', 'pre owned car', 'previously owned', 'part exchange', 'used cars', 'resale',
    'cant afford new', 'cheaper older car', 'whats my car worth', 'swap my old car',
    'value my vehicle', 'nearly new', 'one previous owner', 'low mileage car', 'get rid of my car',
    'car resale', 'sell your vehicle', 'auto market',
  ],
  tr: [
    'ikinci el', '2 el', 'ikinci el araç', 'kullanılmış araba', 'takas', 'araç takas',
    'arabamı satmak istiyorum', 'eski aracımı vereceğim', 'elden düşme', 'kullanılmış otomobil',
    'takaslı satış', 'az kullanılmış araç', 'arabamı değiştirmek istiyorum', 'ikinci el ilanları',
    'sıfır almaya bütçem yetmiyor', 'daha ucuz araba', 'arabamı kaça alırsınız',
    'aracımı değerlendirin', 'ilk elden araba', 'kelepir', 'birinci sahibinden',
    'eskiyi verip yenisini al', 'arabamı elden çıkarmak istiyorum', 'hasarsız kayıtsız',
    'temiz kullanılmış', 'kullanılmış araçlar', 'satılık arabam var', '2 el araç al', 'oto pazarı',
    'kilometresi düşük',
  ],
};
