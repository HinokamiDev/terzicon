import { ground, maxRadius, path, softLine } from '#draw';

export const about = {
  name: { en: 'Fuel pump', tr: 'Yakıt pompası' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['gas pump', 'petrol pump', 'gas station', 'filling station'],
    tr: ['benzin pompası', 'benzinlik', 'akaryakıt pompası', 'benzin istasyonu'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [3.4, 2],
          [13.8, 2],
          [13.8, 22, 0],
          [3.4, 22, 0],
        ],
        maxRadius(p, 2.4),
      ),
    ],
    details: ['M3.4 9.8H13.8'],
    lines: [
      ground(p, 2, 15.2),
      softLine(
        [
          [13.8, 12.6],
          [16.6, 12.6],
          [16.6, 18.8],
          [22 - half, 18.8],
          [22 - half, 8.6],
          [17.6, 4.2],
        ],
        p,
        1.6,
      ),
    ],
  };
}
export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fuel policy', 'full tank', 'return with a full tank', 'fill up the car', 'refuel',
    'where to get gas', 'unleaded', 'petrol station', 'pump with a hose', 'fuel cost', 'nozzle',
    'top up the tank', 'fuel type', 'gas price', 'service station',
  ],
  tr: [
    'depoyu doldur', 'yakıt al', 'mazot al', 'benzin al', 'yakıtı doldurup getir',
    'yakıt politikası', 'pompa', 'petrol istasyonu', 'petrolcü', 'hortumlu pompa', 'full depo',
    'yakıt türü', 'akaryakıt fiyatı', 'kurşunsuz', 'yakıt size ait', 'deposu dolu teslim',
  ],
};
