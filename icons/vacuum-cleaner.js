import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Vacuum cleaner', tr: 'Süpürge' },
  label: { en: 'Vacuum cleaners', tr: 'Elektrikli ev aletleri' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['vacuum', 'vacuum cleaners'],
    tr: ['elektrikli ev aletleri', 'elektrikli süpürge'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 15.6, 1],
          [5, 12.4],
          [10.6, 12.4],
          [13.4, 16],
          [13.4, 20.6],
          [2, 20.6],
        ],
        maxRadius(p, 2),
      ),
    ],
    lines: [
      !p.sharp
        ? 'M8 12.6C8 6 10.4 3 13.4 3C16.2 3 17.4 5 17.6 8L18.6 17.4'
        : 'M8 12.6V6.6L11 3H15L17.4 6L18.6 17.4',
    ],
    solid: [
      path(
        [
          [16.2, 17.2],
          [21, 17.2],
          [22, 20.6],
          [15.4, 20.6],
        ],
        maxRadius(p, 0.9),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'vacuum cleaner', 'vacuum', 'hoover', 'robot vacuum', 'cleaning', 'vacuuming', 'carpet cleaner',
    'dust suction', 'clean the floor', 'housekeeping', 'stick vacuum', 'cleaner', 'dusty floor',
    'crumbs on carpet', 'sucks up dirt', 'pet hair', 'suction power', 'cordless cleaner',
    'house cleaning', 'tidy up', 'cleans by itself', 'maid service', 'sweep the house',
    'room cleaning',
  ],
  tr: [
    'süpürge', 'elektrikli süpürge', 'robot süpürge', 'ev temizliği', 'temizlik', 'toz çekme',
    'yer süpürme', 'elektrikli ev aletleri', 'halı temizliği', 'süpür', 'dik süpürge',
    'evi temizlemek istiyorum', 'temizlik aleti', 'toz torbalı süpürge', 'yerler toz içinde',
    'halı kirlendi', 'ev pislik içinde', 'kırıntıları çek', 'elektrik süpürgesi',
    'kedi tüyü temizleme', 'hortumlu temizleyici', 'şarjlı süpürge', 'toz al',
    'temizliğe gelecek kişi', 'temizlik hizmeti', 'kendi kendine gezen temizleyici', 'emiş gücü',
    'oda temizliği', 'vakumlu', 'yerleri süpüreceğim',
  ],
};
