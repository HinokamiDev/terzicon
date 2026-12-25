import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Golf', tr: 'Golf' },
  topic: 'Games and culture',
  sectors: ['books', 'travel'],
  words: {
    en: ['golf course', 'hole in one', 'flag in hole'],
    tr: ['golf sahası', 'delikteki bayrak', 'golf topu'],
  },
};

export function draw(p) {
  return {
    lines: [
      `M9.4 ${round(2 + capInset(p))}V18.6`,
      'M6.6 16.2C4 16.8 2.8 17.8 2.8 18.8C2.8 20.2 6.8 21.2 11.6 21.2S20.4 20.2 20.4 18.8C20.4 17.6 17.4 16.6 13.4 16.4',
    ],
    solid: [
      path(
        [
          [9, 2],
          [18.6, 5.4],
          [9, 8.8],
        ],
        evenRadius(p, 0.5),
      ),
      circle(16.6, 12.6, 1.7),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'golfing', 'golf club', 'tee time', 'putting green', 'flagstick', 'driving range',
    'eighteen holes', 'golf lessons', 'golf resort', 'book a round', 'golf membership',
    'hit a tiny ball', 'golfer', 'golf tournament', 'fairway', 'putt', 'flag on grass',
    'clubhouse sport', 'golf available here', 'crazy golf',
  ],
  tr: [
    'golf oynamak', 'golf kulübü', 'golf sopası', 'delikli yeşil saha', 'çimde bayrak',
    'topu deliğe sokmak', 'golf turnuvası', 'golf dersi', 'mini golf', 'golf tatili', 'golf oteli',
    'tee saati al', 'green alanı', 'vuruş antrenmanı', 'golf arabası sahası',
    'sopayla küçük topa vurmak', 'golfçü', 'on sekiz delik', 'golf rezervasyonu', 'golf üyeliği',
    'golf imkanı var mı', 'bayraklı delik', 'saha sporu sopalı', 'golf oynanan yer',
    'golf malzemeleri',
  ],
};
