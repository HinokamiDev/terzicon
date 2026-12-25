import { cloud, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Storm', tr: 'Fırtına' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['thunderstorm', 'lightning', 'bad weather'],
    tr: ['gök gürültülü', 'şimşekli hava', 'sağanak', 'kötü hava'],
  },
  aliases: { sfSymbols: ['cloud.bolt.rain'] },
};

export function draw(p) {
  return {
    body: [cloud(12, 8.4, 0.8)],
    solid: [
      path(
        [
          [13.4, 15.6],
          [9.2, 19.6],
          [11.6, 19.6],
          [10.4, 23],
          [14.8, 18.4],
          [12.4, 18.4],
        ].map(([x, y]) => [x, round(y - 0.6)]),
        noRadius(p),
      ),
    ],
    lines: ['M7 17L6 19.8M18 17L17 19.8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'thunder', 'lightning bolt', 'lightning strike', 'cloud with lightning', 'severe weather',
    'storm warning', 'weather alert', 'heavy rain', 'stormy', 'tempest', 'rough weather',
    'stay indoors', 'flights cancelled', 'power cut weather', 'hurricane', 'thundery showers',
    'thunder and lightning', 'downpour', 'weather delay', 'electrical storm',
  ],
  tr: [
    'şimşek', 'yıldırım', 'yıldırım düştü', 'gök gürlüyor', 'gök gürültüsü', 'bulut ve şimşek',
    'buluttan çıkan yıldırım', 'sert hava', 'kuvvetli yağış', 'şiddetli yağmur', 'bora',
    'hava bozdu', 'hava çok kötü', 'fırtına uyarısı', 'sarı kod', 'turuncu kod',
    'meteoroloji uyarısı', 'sel uyarısı', 'dışarı çıkmayın', 'uçuşlar iptal',
    'vapur seferleri iptal', 'hava karardı', 'korkunç hava', 'hava muhalefeti nedeniyle gecikme',
    'kasırga',
  ],
};
