export const about = {
  name: { en: 'Volcano', tr: 'Yanardağ' },
  topic: 'Weather and nature',
  sectors: ['travel', 'education'],
  words: {
    en: ['eruption', 'lava', 'crater', 'magma'],
    tr: ['volkan', 'lav', 'krater', 'püskürme'],
  },
};

// Lower edge of the lava that runs from the crater.
const EDGE =
  'L16.4 13C15.4 13 15.6 14.8 14.6 14.8C13.6 14.8 13.8 12.8 12.9 12.8C11.9 12.8 12.5 17.2 11.1 17.2C9.7 17.2 10.3 13.4 9.2 13.4C8.4 13.4 8.4 14 7.4 14';

export function draw(p) {
  const tip = p.roundCaps ? 3 : 2;
  return {
    body: [
      p.sharp
        ? 'M8.2 9.4H15.8C16.6 14.4 18.6 18.4 22 22H2C5.4 18.4 7.4 14.4 8.2 9.4z'
        : 'M8.2 9.4H15.8C16.6 13.9 18.3 17.6 21.4 20.4C22.3 21.2 22 22 20.8 22H3.2C2 22 1.7 21.2 2.6 20.4C5.7 17.6 7.4 13.9 8.2 9.4z',
    ],
    solid: [`M8.2 9.4H15.8${EDGE}z`],
    lines: [`M12 6.4V${tip}`, 'M8.4 6.6C8.2 4.8 6.8 3.8 4.8 4M15.6 6.6C15.8 4.8 17.2 3.8 19.2 4'],
    selected: { solid: null, details: ['M19 13' + EDGE + 'L5 14'] },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'volcano', 'volcanic eruption', 'eruption', 'lava', 'erupting mountain', 'crater', 'volcanic',
    'natural disaster', 'ash cloud', 'geology', 'about to explode', 'fire mountain', 'magma',
    'hot lava', 'mountain with smoke', 'active volcano', 'geography class', 'vesuvius', 'pompeii',
    'etna', 'blow my top', 'mountain with a hole', 'molten rock', 'spewing fire',
    'school science project mountain', 'flights cancelled by ash', 'dormant volcano', 'hawaii lava',
    'boiling with anger',
  ],
  tr: [
    'yanardağ', 'volkan', 'yanardağ patlaması', 'lav', 'lav püskürten dağ', 'magma', 'volkanik',
    'patlayan dağ', 'püskürme', 'kül bulutu', 'krater', 'jeoloji', 'patlamak üzereyim',
    'ateş püskürten dağ', 'aktif yanardağ', 'coğrafya dersi', 'dağdan akan lav', 'volkanik taş',
    'volkanik patlama', 'vezüv', 'pompei', 'dumanı tüten dağ', 'içinden ateş çıkan dağ',
    'sinirden patlayacağım', 'volkanik ada gezisi', 'sönmüş yanardağ', 'nemrut krateri',
    'kül yağıyor', 'kızgın lav', 'tepesi delik dağ', 'fen projesi dağ', 'doğal afet',
    'ağzından ateş akan',
  ],
};
