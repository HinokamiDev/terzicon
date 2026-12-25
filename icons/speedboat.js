import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Speedboat', tr: 'Sürat teknesi' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['motorboat', 'powerboat', 'water taxi'],
    tr: ['sürat motoru', 'motorlu tekne', 'deniz taksi', 'motorbot'],
  },
};

export function draw(p) {
  const a = round(2 + capInset(p));
  const b = round(22 - capInset(p));
  return {
    // The bow rises out of the water.
    body: ['M2 10.4L22 5.8C20.8 11.8 17 16 11.4 16H4.2z'],
    solid: [
      path(
        [
          [5.6, 10],
          [8.8, 3.6, 0.8],
          [10.8, 3.6, 0.8],
          [17, 7.4],
        ],
        evenRadius(p, 0.9),
      ),
    ],
    lines: [
      `M${a} 20.6C3.8 20.6 4.4 19.2 6.4 19.2S9.4 20.6 11.4 20.6S14.4 19.2 16.4 19.2S19.8 20.6 ${b} 20.6`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'speedboat', 'boat tour', 'boat rental', 'water sports', 'fast boat', 'boating', 'launch',
    'jet boat', 'rent a motorboat', 'ride on the waves', 'boat engine', 'harbor tour',
    'tow a water skier', 'private transfer by sea', 'boat license', 'outboard motor', 'motor boat',
    'launch boat', 'motor yacht', 'sea transport', 'outboard', 'ferry boat',
  ],
  tr: [
    'sürat teknesi', 'bot', 'hız teknesi', 'tekne kiralama', 'su sporu', 'dalgaları yarmak',
    'hızlı tekne', 'marina gezisi', 'bot kiralama', 'denizde hız', 'tekne motoru',
    'su kayağı çeken tekne', 'denizden transfer', 'özel tekne turu', 'amatör denizci belgesi',
    'koya tekneyle gitmek', 'kaptansız tekne', 'deniz motoru', 'vapur', 'gezi teknesi',
    'tekne kiralama motorlu', 'deniz ulaşımı', 'feribot benzeri', 'balıkçı motoru', 'motor yat',
    'iskele seferi',
  ],
};
