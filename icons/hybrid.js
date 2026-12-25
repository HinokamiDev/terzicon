import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Hybrid', tr: 'Hibrit' },
  hint: { en: 'A hybrid that never plugs in.', tr: 'Prize takılmayan hibrit.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: { en: ['mild hybrid'], tr: ['hibrit motor'] },
};

export function draw(p) {
  return {
    body: ['M7.8 4.2C7.8 4.2 13.4 10.2 13.4 14.2A5.6 5.6 0 0 1 2.2 14.2C2.2 10.2 7.8 4.2 7.8 4.2z'],
    solid: [
      path(
        [
          [19.4, 4.2, 0.2],
          [14.8, 12.6, 0.2],
          [17.9, 12.6, 0],
          [16.8, 19.8, 0.2],
          [22, 10.8, 0.2],
          [18.8, 10.8, 0],
        ],
        maxRadius(p, 1.6),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hybrid', 'hybrid car', 'hybrid engine', 'mild hybrid', 'full hybrid', 'self charging hybrid',
    'petrol electric', 'gas electric', 'hybrid system', 'hybrid vehicle', 'hev', 'dual power',
    'never needs plugging in', 'half electric half petrol', 'uses both gas and electricity',
    'no plug needed', 'battery assisted engine', 'regenerative braking', 'low consumption car',
    'two motors one car', 'mixed power', 'electrified petrol', 'charges while you drive',
  ],
  tr: [
    'hibrit', 'hibrit araç', 'hibrit motor', 'yarı elektrikli', 'elektrik ve benzin',
    'prizsiz hibrit', 'kendi şarj olan hibrit', 'hafif hibrit', 'melez araç', 'çift motorlu araç',
    'benzinli elektrikli', 'tasarruflu motor', 'hibrit sistem', 'hibrit modeller',
    'hem benzin hem elektrik', 'şarj etmeden elektrikli', 'az yakan araba',
    'kendi kendini şarj eden', 'frende şarj olan', 'melez motor', 'iki motoru olan araba',
    'fişe takmadan giden', 'mhev', 'karma motor', 'benzinli ama elektrik destekli',
    'şehirde sessiz giden', 'yakıttan kazandıran', 'çevreci benzinli', 'geri kazanımlı frenleme',
  ],
};
