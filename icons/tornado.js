import { ellipse } from '#draw';

export const about = {
  name: { en: 'Tornado', tr: 'Hortum' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['twister', 'whirlwind', 'cyclone', 'hurricane'],
    tr: ['kasırga', 'tayfun', 'siklon', 'girdap'],
  },
};

// The rings lean to one side and back; a straight stack would read as a filter.
export function draw(p) {
  return {
    lines: [
      ellipse(8.9, p.simple ? 2.9 : 2.6, 0, 12, 5.6),
      'M5.4 11.2C8.6 13.4 15.6 13.4 19.2 10.8',
      'M9 15.8C11.2 17 15 16.9 17.4 15.2',
      'M9.6 19.8C11 20.6 13 20.4 14.4 19.2',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tornado', 'twister', 'hurricane', 'cyclone', 'windstorm', 'typhoon', 'whirlwind',
    'severe weather', 'natural disaster', 'funnel cloud', 'weather warning', 'vortex',
    'spinning wind', 'storm chaser', 'take shelter', 'messy like a whirlwind', 'blown away',
    'wizard of oz', 'roof blown off', 'spinning funnel', 'upside down cone of wind', 'dust devil',
    'storm insurance', 'disaster relief', 'emergency alert', 'storm shelter', 'swirl',
    'chaos everywhere', 'whirl',
  ],
  tr: [
    'hortum', 'kasırga', 'şiddetli rüzgar', 'tayfun', 'siklon', 'dönen rüzgar',
    'huni şeklinde bulut', 'hava uyarısı', 'doğal afet', 'girdap', 'rüzgar fırtınası',
    'meteoroloji uyarısı', 'kuvvetli rüzgar', 'hortum çıktı', 'çatıları uçurdu', 'sığınağa gir',
    'afet uyarısı', 'her şeyi savuran rüzgar', 'fırtına çatıyı götürdü', 'dönerek gelen rüzgar',
    'huni gibi dönen', 'yerden göğe toz', 'toz şeytanı', 'tornedo', 'kiklon', 'harikeyn',
    'sel fırtına sigortası', 'afet sigortası', 'afad', 'ortalığı dağıtmak', 'oz büyücüsü', 'burgaç',
    'ev savruldu', 'seralar yıkıldı',
  ],
};
