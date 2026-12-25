import { chargingCable, chargingPlug, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Electric vehicle', tr: 'Elektrikli araç' },
  hint: { en: 'A car that runs on electricity only.', tr: 'Yalnız elektrikle giden araç.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['bev', 'electric car', 'fully electric'],
    tr: ['tam elektrikli', 'elektrikli otomobil'],
  },
};

export function draw(p) {
  return {
    lines: [chargingCable(p)],
    solid: [
      ...chargingPlug(p),
      path(
        [
          [11.9, 8, 0.2],
          [7.2, 14.2, 0.2],
          [10.3, 14.2, 0],
          [9.7, 18.4, 0.2],
          [14.4, 12.2, 0.2],
          [11.3, 12.2, 0],
        ],
        maxRadius(p, 1),
      ),
    ],
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'electric vehicle', 'electric car', 'bev', 'fully electric', 'all electric', 'battery electric',
    'e car', 'zero fuel car', 'electric models', 'electric automobile', 'battery powered car',
    'no more petrol', 'silent car', 'car you plug in', 'switch to electric', 'runs on electricity',
    'car without exhaust', 'lightning bolt car', 'go electric', 'no fuel needed', 'quiet drive',
    'car with no engine noise', 'charge at home car',
  ],
  tr: [
    'elektrikli araç', 'elektrikli araba', 'ev', 'elektrikli otomobil', 'tam elektrikli',
    'elektrikli', 'fişli araba', 'şarjlı araba', 'yüzde yüz elektrikli', 'elektrik motorlu',
    'benzinsiz araba', 'yıldırımlı araba', 'elektrikli modeller', 'bataryalı araç',
    'prizle çalışan araba', 'benzin almak istemiyorum', 'yakıt derdi olmasın', 'mazot yakmıyor',
    'sessiz araba', 'egzozu olmayan araba', 'elektrikle giden taşıt', 'çevreci otomobil',
    'akülü araba', 'sadece elektrikle çalışan', 'yakıtsız araba', 'evde dolan araba',
    'elektriğe geçmek istiyorum', 'şimşekli otomobil', 'pille giden araba', 'geleceğin arabası',
    'elektrikliye geç',
  ],
};
