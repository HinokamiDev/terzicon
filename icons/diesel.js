import { line, path } from '#draw';

export const about = {
  name: { en: 'Diesel', tr: 'Yakıt, dizel' },
  label: { en: 'Fuel', tr: 'Yakıt' },
  hint: { en: 'Diesel fuel.', tr: 'Dizel yakıt.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['gas', 'petrol', 'gas station', 'pump', 'fuel'],
    tr: ['benzin', 'akaryakıt', 'benzin istasyonu', 'yakıt tipi'],
  },
  aliases: { sfSymbols: ['fuelpump'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const hose = [
    [14, 12],
    [17.2, 12],
    [17.2, 18.7, { radius: 1.9 }],
    [22 - half, 18.7, { radius: 1.9 }],
    [22 - half, 8.7, 0.6],
    [17.9, 4.6],
  ];
  return {
    body: [
      path(
        [
          [4, 2],
          [14.5, 2],
          [14.5, 22, 0],
          [4, 22, 0],
        ],
        p,
      ),
    ],
    details: [
      p.weight > 1.5 ? `M${2 + p.weight + 1.6} 9.6H${14.5 - p.weight - 1.6}` : 'M4.9 9.6H11.6',
    ],
    lines: [`M${p.roundCaps ? 3 : 2} ${22 - half}H${p.roundCaps ? 16.5 : 17.5}`, line(hose, p)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'diesel', 'fuel', 'gas', 'fuel pump', 'gas station', 'petrol station', 'gas pump', 'fuel type',
    'refuel', 'filling station', 'fuel nozzle', 'fill up', 'out of fuel', 'fill the tank',
    'diesel engine', 'running on empty', 'litres per hundred km', 'petrol pump with hose',
    'fuel cost', 'derv', 'fuel economy', 'tank up', 'mpg', 'forecourt',
  ],
  tr: [
    'dizel', 'motorin', 'mazot', 'yakıt', 'petrol', 'akaryakıt', 'benzin pompası', 'yakıt pompası',
    'benzin istasyonu', 'benzinlik', 'yakıt tipi', 'yakıt al', 'depoyu doldur',
    'akaryakıt istasyonu', 'pompa tabancası', 'yakıt tüketimi', 'benzin', 'depo boşaldı',
    'benzin bitti', 'kaç litre yakıyor', 'mazotlu araba', 'mazotçu', 'yakıt koymam lazım',
    'yakıt nereden alırım', 'pompacı', 'litre fiyatı', 'lpg benzin mazot', 'gaz yağı',
    'yüz kilometrede ne yakar', 'yakıt masrafı', 'arabaya yakıt koy', 'hortumlu pompa',
    'akaryakıt fiyatı',
  ],
};
