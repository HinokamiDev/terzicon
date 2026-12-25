import { dot, path } from '#draw';

export const about = {
  name: { en: 'Traffic fine', tr: 'Trafik cezası' },
  topic: 'Vehicles',
  sectors: ['automotive', 'finance'],
  words: {
    en: ['ticket', 'speeding ticket', 'penalty', 'fine'],
    tr: ['ceza', 'trafik cezası öde', 'ceza makbuzu', 'hız cezası'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [20, 2],
          [20, 22, 0],
          [16, 19.4, 0],
          [12, 22, 0],
          [8, 19.4, 0],
          [4, 22, 0],
        ],
        p,
      ),
    ],
    dots: [dot(p, 12, 15.4)],
    details: ['M12 6.2V11.8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'parking ticket', 'got a fine', 'pay a fine', 'penalty notice', 'radar fine', 'late fee',
    'violation', 'who pays the fine', 'fine for speeding', 'citation', 'red light fine',
  ],
  tr: [
    'ceza yedim', 'radara yakalandım', 'ceza geldi', 'ceza kime ait', 'park cezası', 'ceza sorgula',
    'makbuz ünlem', 'gecikme cezası', 'kırmızı ışık cezası', 'ceza ödemek', 'ihlal', 'para cezası',
    'plakaya ceza',
  ],
};
