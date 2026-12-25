import { circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Subway', tr: 'Metro' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['metro', 'underground station', 'public transport'],
    tr: ['metro durağı', 'yer altı treni', 'm harfi', 'toplu taşıma'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    details: [
      line(
        [
          [7.4, 16.2],
          [7.4, 8],
          [12, 13.4],
          [16.6, 8],
          [16.6, 16.2],
        ],
        evenRadius(p, 0.3),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'subway', 'underground', 'tube', 'metro station', 'public transit', 'rapid transit',
    'city transport', 'metro line', 'subway train', 'commute', 'nearest station', 'avoid traffic',
    'mind the gap', 'last train tonight', 'turnstile', 'platform', 'walking distance to metro',
    'underground map', 'transit card', 'train under the city', 'u bahn', 'rush hour', 'm sign',
  ],
  tr: [
    'metro', 'yeraltı treni', 'tünelde tren', 'metro istasyonu', 'toplu taşıma', 'şehir içi ulaşım',
    'raylı sistem', 'metroyla nasıl gelirim', 'metro durağı', 'metro hattı', 'tren', 'aktarma',
    'en yakın metro', 'yer altı ulaşımı', 'trafikte kalmak istemiyorum', 'yerin altından giden',
    'marmaray', 'turnike', 'vagon kapısı kapanıyor', 'akbil', 'son metro kaçta', 'peron',
    'en yakın durak metroya yakın', 'metroya yürüme mesafesi', 'yer altı istasyonu', 'tüp geçit',
    'hat haritası', 'sabveyn', 'işe trenle gitmek',
  ],
};
