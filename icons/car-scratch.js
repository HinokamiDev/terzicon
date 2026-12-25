import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Scratch', tr: 'Çizik' },
  topic: 'Vehicles',
  sectors: ['automotive', 'finance'],
  words: {
    en: ['scratched car', 'paint damage', 'car door'],
    tr: ['araba çiziği', 'boya çiziği', 'kapı çiziği'],
  },
};

// A door is the place where a scratch is looked for.
export function draw(p) {
  return {
    body: [
      path(
        [
          [2.6, 11.6, 0.6],
          [9.2, 2.6],
          [21, 2.6],
          [21, 21.4],
          [6.6, 21.4],
          [2.6, 16.6, 0.6],
        ],
        maxRadius(p, 2.4),
      ),
    ],
    details: [
      'M3 11.4H21',
      p.simple
        ? 'M9.4 18.4L12.4 14.2M14 18.4L17 14.2'
        : 'M7.8 17.4L9.8 14.6M11 18.6L14.2 14.2M15.4 18.2L17.6 15',
    ],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'someone scratched my car', 'keyed my car', 'small damage', 'scuff', 'paint repair',
    'who pays for a scratch', 'scratch on the door', 'cosmetic damage', 'polish out a scratch',
    'minor damage', 'dent and scratch',
  ],
  tr: [
    'arabam çizilmiş', 'çizik benden mi bilinir', 'kapı çizik', 'boya koruma', 'pasta cila',
    'küçük hasar', 'sürtmüş', 'çizik onarım', 'araba kapısı', 'boyası çizildi',
    'anahtarla çizmişler', 'ufak çizikler', 'lokal boya',
  ],
};
