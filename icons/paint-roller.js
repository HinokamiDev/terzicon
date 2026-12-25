import { evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Paint roller', tr: 'Boya' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['wall paint', 'painting', 'renovate', 'decorate'],
    tr: ['boya rulosu', 'duvar boyası', 'boya badana', 'tadilat'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2.6, 16, 6.8), evenRadius(p, 1.8))],
    lines: [
      line(
        [
          [18, 6],
          [22 - p.weight / 2, 6],
          [22 - p.weight / 2, 12.4],
          [11.4, 12.4],
          [11.4, 15.4],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    solid: [path(rect(9.2, 15, 4.4, 7.2), evenRadius(p, 1.2))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'roller', 'paint the walls', 'house painter', 'change wall colour', 'redecorate',
    'home improvement', 'room makeover', 'hire a painter', 'fresh coat of paint', 'theme colours',
    'change the look', 'diy decorating', 'paintbrush', 'paint brush', 'brush', 'painting', 'paint',
    'brush tool', 'colorize', 'artist brush', 'art', 'design', 'customize look', 'decorate',
    'colour it in',
  ],
  tr: [
    'duvarı boyat', 'evi boyatmak istiyorum', 'odanın rengini değiştir', 'boyacı', 'boyacı ustası',
    'rulo fırça', 'badanacı', 'dış cephe boyası', 'iç cephe boyası', 'yapı malzemesi', 'evi yenile',
    'tavan boyası', 'duvar rengi seç', 'tema rengi', 'görünümü değiştir', 'boya fırçası', 'fırça',
    'resim fırçası', 'boyama', 'boya', 'boyamak', 'resim yapmak', 'fırça aracı', 'renklendir',
    'tasarım yap', 'sanat', 'ressam fırçası', 'duvar boyamak', 'süsleme',
  ],
};
