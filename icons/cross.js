import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Cross', tr: 'Haç' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['christian cross', 'latin cross', 'crucifix', 'church'],
    tr: ['istavroz', 'latin haçı', 'kilise'],
  },
};

/** The long lower arm and the open outline keep it apart from plus. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [8.8, 2],
          [15.2, 2],
          [15.2, 6.4, 0],
          [20, 6.4],
          [20, 12.8],
          [15.2, 12.8, 0],
          [15.2, 22],
          [8.8, 22],
          [8.8, 12.8, 0],
          [4, 12.8],
          [4, 6.4],
          [8.8, 6.4, 0],
        ],
        evenRadius(p, 1.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cross', 'christian cross', 'christianity', 'church', 'faith', 'religion', 'crucifix',
    'latin cross', 'christian symbol', 'jesus', 'chapel', 'place of worship', 'christian',
    'catholic', 'protestant', 'easter', 'sunday service', 'find a church', 'grave cross',
    'cemetery',
  ],
  tr: [
    'haç', 'istavroz', 'hristiyanlık', 'kilise', 'hristiyan sembolü', 'din', 'inanç', 'isa',
    'latin haçı', 'kilise işareti', 'mezar haçı', 'dini sembol', 'ibadethane', 'hıristiyan',
    'hz isa', 'katolik', 'protestan', 'uzun kollu haç', 'haç işareti', 'paskalya', 'şapel',
    'pazar ayini',
  ],
};
