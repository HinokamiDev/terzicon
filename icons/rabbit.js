import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Rabbit', tr: 'Tavşan' },
  topic: 'Weather and nature',
  sectors: ['cosmetics', 'baby'],
  words: {
    en: ['bunny', 'cruelty free', 'not tested on animals', 'pet'],
    tr: ['evcil hayvan', 'hayvanlarda denenmemiştir', 'tavşancık'],
  },
  aliases: { sfSymbols: ['hare'] },
};

export function draw(p) {
  return {
    body: [
      'M7.8 9.6C5.6 6.8 5.4 1.8 7.8 1.8C10.2 1.8 11.2 5.6 11.2 8.4H12.8C12.8 5.6 13.8 1.8 16.2 1.8C18.6 1.8 18.4 6.8 16.2 9.6A7 7 0 1 1 7.8 9.6z',
    ],
    dots: [
      circle(9.2, 14.2, 1.25),
      circle(14.8, 14.2, 1.25),
      path(
        [
          [10.6, 16.8],
          [13.4, 16.8],
          [12, 18.4],
        ],
        evenRadius(p, 0.3),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'no animal testing', 'not tested on bunnies', 'vegan cosmetics', 'animal friendly',
    'two long ears', 'eats carrots', 'out of the hat', 'small pets', 'fluffy', 'hopping animal',
    'kind to animals', 'rabbit', 'bunny', 'hare', 'long ears', 'easter bunny', 'pet rabbit', 'fast',
    'speed up', 'hop', 'cottontail', 'carrot', 'animal',
  ],
  tr: [
    'hayvanlar üzerinde denenmemiş', 'hayvan dostu', 'vegan kozmetik', 'iki uzun kulaklı',
    'kulakları dik hayvan', 'havuç sever', 'kümeste beslenen', 'evcil hayvan mağazası',
    'minik dostlar', 'pet shop', 'hoplayıp zıplayan', 'şapkadan çıkan', 'hayvan deneyi yok',
    'tavşan yemi', 'çocuk kitabı kahramanı', 'tavşan', 'tavşancık', 'uzun kulak', 'havuç yiyen',
    'ada tavşanı', 'yaban tavşanı', 'evcil tavşan', 'zıplayan hayvan', 'pamuk kuyruk', 'hızlı',
    'hızlı mod', 'kemirgen dost', 'yavru tavşan', 'paskalya tavşanı', 'hayvan',
  ],
};
