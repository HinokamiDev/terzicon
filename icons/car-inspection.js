import { evenRadius, noRadius, path, rect, smallCar } from '#draw';

export const about = {
  name: { en: 'Handover report', tr: 'Teslim tutanağı' },
  topic: 'Vehicles',
  sectors: ['automotive', 'finance'],
  words: {
    en: ['vehicle check', 'handover checklist', 'condition report', 'car checklist'],
    tr: ['teslim belgesi', 'araç teslim formu', 'araç kontrol', 'ekspertiz raporu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 3.6, 17.2, 18.4), p)],
    gap: [path(rect(7, 0.6, 10, 7.6), noRadius(p))],
    solid: [path(rect(8.4, 2, 7.2, 4.6), evenRadius(p, 1.2))],
    dots: [smallCar(p, 7.2, 9.8, 0.48, { windshield: p.simple ? 0 : 6.4 })],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'check the car together', 'pick up and return form', 'signed for the car', 'inspection list',
    'car condition', 'before you drive off', 'rental agreement', 'note the damage',
    'clipboard with a car', 'mot', 'roadworthy test',
  ],
  tr: [
    'araç muayenesi', 'aracı birlikte kontrol etmek', 'teslim alırken bak', 'iade tutanağı',
    'teslim ve iade', 'aracın hâli yazılır', 'kira sözleşmesi', 'araç durum raporu',
    'hasar yazılsın', 'tüvtürk', 'kontrol listesi araba', 'imzalı teslim', 'oto ekspertiz',
  ],
};
