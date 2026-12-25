import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Sailboat', tr: 'Yelkenli' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['yacht', 'sailing', 'boat rental'],
    tr: ['yat', 'tekne kirala', 'mavi tur', 'deniz turu'],
  },
  aliases: { sfSymbols: ['sailboat'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [11.4, 2],
          [11.4, 15],
          [3, 15],
        ],
        evenRadius(p, 1),
      ),
      path(
        [
          [2, 17.2],
          [22, 17.2],
          [18.8, 22],
          [5.2, 22],
        ],
        evenRadius(p, 1.4),
      ),
      path(
        [
          [13.6, 5.4],
          [20.6, 15],
          [13.6, 15],
        ],
        evenRadius(p, 1),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'boat', 'wind powered boat', 'i want to sail', 'triangle on the water', 'sailing lessons',
    'private boat tour', 'holiday on a boat', 'hire a boat', 'water sports', 'day trip by boat',
    'dinghy', 'island hopping', 'sailboat', 'sailing boat', 'sail', 'sailing', 'yacht', 'boat trip',
    'cruise on a yacht', 'sea holiday', 'yacht charter', 'regatta', 'boat with a sail', 'set sail',
  ],
  tr: [
    'rüzgârla giden', 'motorsuz tekne', 'tekneyle gezmek istiyorum', 'mavi yolculuğa çıkalım',
    'teknede tatil', 'koy koy gezelim', 'kaptanlı tekne', 'günübirlik tekne turu', 'yelken kursu',
    'denizde beyaz üçgen', 'sandal', 'kotra', 'su sporları', 'yelken yarışı', 'yelkenli',
    'yelkenli tekne', 'yelken', 'yat', 'tekne turu', 'deniz tatili', 'yelkencilik', 'mavi yolculuk',
    'denize açılmak', 'rüzgarla giden tekne', 'yat kiralama', 'marina', 'üçgen yelkenli gemi',
    'yat limanı', 'yaz tatili teknesi',
  ],
};
