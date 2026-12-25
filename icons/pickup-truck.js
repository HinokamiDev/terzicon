import { evenRadius, path, wheels } from '#draw';

export const about = {
  name: { en: 'Pickup truck', tr: 'Pikap' },
  topic: 'Vehicles',
  sectors: ['automotive', 'logistics'],
  words: {
    en: ['pickup', 'truck bed', 'double cab', 'ute'],
    tr: ['kamyonet', 'açık kasa', 'çift kabin', 'kasalı araç'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 10.8, 0.6],
          [10.2, 10.8, 0],
          [10.2, 4.6],
          [16, 4.6],
          [19.4, 10.8, 0.4],
          [22, 12.2],
          [22, 17.8],
          [2, 17.8],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    ...wheels(
      p,
      [
        [6.6, 17.6],
        [17.4, 17.6],
      ],
      3.1,
    ),
    details: ['M10.2 11H19.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pickup', 'open bed truck', 'small truck', 'light truck', 'bakkie', 'flatbed pickup',
    'crew cab', 'single cab', 'work truck', 'farm truck', 'hauling vehicle', 'car with a cargo bed',
    'carry materials in the back', 'utility vehicle with tray', 'commercial pickup',
    'pickup models', 'tradie truck', 'load bed',
  ],
  tr: [
    'pikap araç', 'pick up', 'kamyonet modelleri', 'arkası açık araba', 'arkası kasalı araba',
    'yük taşıyan küçük araç', 'açık kasalı kamyonet', 'tek kabin', 'yarı kamyon', 'küçük kamyon',
    'çiftçi arabası', 'köy arabası', 'malzeme taşımak için araç', 'esnaf aracı', 'ticari pikap',
    'arkasına eşya atılan araba', 'şantiye aracı', 'odun taşınan araba', 'hem binek hem yük',
    'kasalı arazi aracı', 'kamyonetçik', 'yük kasası', 'iş aracı', 'arkası kargo alanlı araç',
    'bahçe işleri için araç',
  ],
};
