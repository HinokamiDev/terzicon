import { circle, path } from '#draw';

export const about = {
  name: { en: 'Young person', tr: 'Genç' },
  topic: 'Account and security',
  sectors: ['core'],
  words: {
    en: ['youth', 'teenager', 'student', 'person with cap'],
    tr: ['genç girişimci', 'öğrenci', 'şapkalı kişi', 'gençlere özel'],
  },
};

/** When filled, the space under the visor opens so the cap does not merge with the face. */
export function draw(p) {
  return {
    body: [
      circle(12, 7.6, 4.6),
      path(
        [
          [3, 22, 0.5],
          [3, 14.4, { radius: 5.8 }],
          [21, 14.4, { radius: 5.8 }],
          [21, 22, 0.5],
        ],
        p,
      ),
    ],
    solid: [
      'M7.1 7.4V6.9A4.9 4.9 0 0 1 16.9 6.9H20.4A.9 .9 0 0 1 21.3 7.8A.9 .9 0 0 1 20.4 8.7H7.9A.8 .8 0 0 1 7.1 7.9z',
    ],
    selected: {
      dots: ['M6 6H18V10.1H6z'],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'teen', 'teens', 'young adult', 'young people', 'young man', 'youngster', 'adolescent',
    'kid with a cap', 'boy with a hat', 'student discount', 'im a student', 'college student',
    'university student', 'high school student', 'gen z', 'under 25', 'young entrepreneur',
    'new graduate', 'intern', 'teen clothing', 'youth program',
  ],
  tr: [
    'delikanlı', 'ergen', 'yeni yetme', 'üniversiteli', 'liseli', 'lise öğrencisi', 'talebe',
    'kepli genç', 'başında kep olan', 'şapkalı çocuk', 'kasketli kişi', 'gençlik', 'gençlik kampı',
    'genç tarifesi', 'öğrenciyim', 'öğrenci indirimi', 'öğrenciye indirim var mı',
    'gençlere indirim', 'gençler için', 'genç giyim', 'yirmi yaş altı', 'on sekiz yaşındayım',
    'yeni mezun', 'stajyer', 'genç nesil', 'oğluma hediye',
  ],
};
