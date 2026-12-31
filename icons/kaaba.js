import { evenRadius, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Kaaba', tr: 'Kâbe' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['Mecca', 'hajj', 'umrah', 'qibla', 'holy mosque'],
    tr: ['Kabe', 'Mekke', 'hac', 'umre', 'kıble'],
  },
};

/** Seen from the street at one corner; the band under the roof and the raised door name it. */
export function draw(p) {
  const door = path(
    [
      [14.8, 13],
      [17.8, 13.4],
      [17.8, 16.8],
      [14.8, 17.4],
    ],
    noRadius(p),
  );
  return {
    body: [
      path(
        [
          [2, 5],
          [9, 2],
          [22, 5],
          [22, 19],
          [9, 22],
          [2, 19],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    dots: ['M2.4 8.7L9 6.7L21.6 8.7V11.1L9 9.3L2.4 11.1z', door],
    details: ['M9 10V21'],
    selected: {
      dots: ['M1 9L9 6.7L23 8.9V11.3L9 9.3L1 11.5z', door],
      details: ['M9 8V24'],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'kaaba', 'kaba', 'kabah', 'mecca', 'makkah', 'hajj', 'umrah', 'qibla', 'pilgrimage',
    'holy site', 'muslim', 'tawaf', 'qibla direction', 'black cube', 'hajj package', 'umrah tour',
    'qibla finder', 'house of god', 'islam holy place', 'black building gold band',
    'muslims face it', 'prayer direction', 'saudi arabia', 'direction of prayer',
    'circle around it', 'hajj travel agency', 'holiest place in islam', 'cube with gold stripe',
    'masjid al haram',
  ],
  tr: [
    'kabe', 'kâbe', 'hac', 'umre', 'kıble', 'mekke', 'hac ibadeti', 'umre turu', 'islam',
    'kıble yönü', 'kutsal mekan', 'müslüman', 'tavaf', 'siyah küp yapı', 'hacca gitmek',
    'kıble bulucu', 'umreye gitmek', 'hac organizasyonu', 'beytullah', 'kutsal topraklar',
    'siyah örtülü yapı', 'altın şeritli siyah küp', 'müslümanların yöneldiği yer', 'namaz yönü',
    'namazda dönülen yer', 'kıble nerede', 'hac ve umre turları', 'mescidi haram',
    'etrafında dönülen', 'suudi arabistan', 'diyanet hac', 'hacı olmak', 'ihram', 'haremi şerif',
  ],
};
