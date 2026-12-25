import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Engine', tr: 'Motor' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['horsepower', 'motor'],
    tr: ['motor bilgisi', 'motor gücü', 'beygir', 'motor yağı'],
  },
  aliases: { sfSymbols: ['engine.combustion'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.8, 7.4],
          [13.8, 7.4],
          [16.4, 10],
          [18, 10],
          [18, 11.8, 0],
          [21.8, 10.2],
          [21.8, 18.4],
          [18, 16.8, 0],
          [18, 19.2],
          [9.8, 19.2],
          [5.8, 15.2],
        ],
        maxRadius(p, 0.9),
      ),
    ],
    lines: [
      p.roundCaps
        ? 'M8.4 4H13M10.7 4V8M3 9.2V15.4M3 12.3H6.6'
        : 'M7.4 4H14M10.7 4V8M3 8.2V16.4M3 12.3H6.6',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'engine', 'horsepower', 'engine power', 'engine size', 'engine oil', 'check engine',
    'engine light', 'under the hood', 'engine specs', 'displacement', 'powertrain',
    'heart of the car', 'whats under the bonnet', 'torque', 'dashboard light came on',
    'car wont start', 'cylinders', 'makes the car go', 'strange noise from hood', 'machinery',
    'power unit',
  ],
  tr: [
    'motor', 'motor bilgisi', 'motor gücü', 'beygir', 'motor hacmi', 'motor yağı', 'motor arızası',
    'beygir gücü', 'silindir', 'kaç beygir', 'mekanik aksam', 'motor arıza lambası',
    'makine dairesi', 'performans verileri', 'arabanın kalbi', 'kaputun altındaki', 'cc', 'kaç cc',
    'tork', 'çekişi nasıl', 'arabayı çalıştıran parça', 'turbo', 'motordan ses geliyor',
    'turbo dizel', 'göstergede motor işareti yandı', 'gücü ne kadar', 'teknik özellikler motor',
    'makine', 'marş basmıyor', 'yağ yakıyor', 'kaç silindirli', 'dört silindir',
  ],
};
