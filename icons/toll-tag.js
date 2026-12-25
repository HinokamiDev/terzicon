import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Toll tag', tr: 'Geçiş etiketi' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['transponder', 'windshield tag', 'toll sticker'],
    tr: ['hgs etiketi', 'hgs cihazı', 'ogs cihazı', 'cam etiketi'],
  },
};

export function draw(p) {
  const end = p.simple ? 12 : 10;
  return {
    body: [
      path(
        [
          [5, 5],
          [19, 5],
          [22, 19.6],
          [2, 19.6],
        ],
        maxRadius(p, 2.6),
      ),
    ],
    dots: [
      path(
        [
          [9.4, 5, 0],
          [14.6, 5, 0],
          [14.6, end],
          [9.4, end],
        ],
        maxRadius(p, 1.2),
      ),
    ],
    // With a single wave the windshield would smile, so the small one has only the tag.
    details: p.simple ? null : ['M9.6 12.6A3.8 3.8 0 0 0 14.4 12.6', 'M7.6 15A7 7 0 0 0 16.4 15'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'electronic toll tag', 'sticker on the windshield', 'rfid tag', 'fast lane pass',
    'pass without stopping', 'car tag', 'windscreen sticker', 'prepaid toll tag', 'toll pass',
    'tag reader', 'parking tag',
  ],
  tr: [
    'ön camdaki etiket', 'camdaki hgs', 'durmadan geçiş', 'otoyol etiketi', 'hgs bakiyesi',
    'hgs yükle', 'arabada hgs var mı', 'cama yapışan etiket', 'temassız geçiş', 'ptt hgs',
    'araç etiketi', 'hızlı geçiş',
  ],
};
