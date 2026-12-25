import { chargingCable, chargingPlug } from '#draw';

export const about = {
  name: { en: 'Plug-in hybrid', tr: 'Şarjlı hibrit' },
  hint: {
    en: 'Charges from an outlet and also takes fuel.',
    tr: 'Prizden şarj olan, yakıtı da olan araç.',
  },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: { en: ['phev'], tr: ['plug-in hibrit', 'dm-i'] },
};

export function draw(p) {
  return {
    lines: [chargingCable(p)],
    solid: [
      ...chargingPlug(p),
      'M10.8 7.8C10.8 7.8 14.4 11.8 14.4 14.3A3.6 3.6 0 0 1 7.2 14.3C7.2 11.8 10.8 7.8 10.8 7.8z',
    ],
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plug in hybrid', 'hybrid', 'hybrid car', 'plugin hybrid vehicle', 'rechargeable hybrid',
    'gas and electric', 'petrol electric', 'dual power', 'hybrid models', 'hybrid drivetrain',
    'chargeable hybrid', 'best of both', 'not ready for full electric', 'electric in town only',
    'half electric', 'two engines', 'falls back to petrol', 'plug and fuel', 'battery plus tank',
    'mixed power', 'electric and fuel', 'part electric car', 'can also use petrol',
  ],
  tr: [
    'şarjlı hibrit', 'plug in hibrit', 'phev', 'hibrit', 'prizden şarj olan hibrit',
    'hem benzinli hem elektrikli', 'hibrit araba', 'fişli hibrit', 'şarj edilebilir hibrit',
    'çift motorlu araç', 'benzin ve elektrik', 'hibrit modeller', 'melez araç', 'yakıtlı ve şarjlı',
    'menzil korkusu yaşamadan', 'hem fişe hem pompaya', 'ikisi bir arada motor',
    'şehirde elektrik yolda benzin', 'şarj biterse benzinle gider', 'elektrik biterse ne olur',
    'iki yakıtlı araba', 'yarı elektrikli', 'karma motor', 'tam elektrikliye hazır değilim',
    'kablolu hibrit', 'hem depo hem batarya', 'iki kaynaktan güç', 'fişe takılan benzinli',
    'prizli hibrit', 'ara çözüm araba',
  ],
};
