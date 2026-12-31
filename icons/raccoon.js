import { ellipse, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Raccoon', tr: 'Rakun' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['trash panda', 'bandit'],
    tr: ['maskeli hayvan', 'çöp karıştıran'],
  },
};

/** The bandit mask across the eyes and a stripe down the forehead. */
export function draw(p) {
  // The hole of the eye runs the other way round than the mask.
  const eye = (rx, x) => ellipse(rx, 1.15, 0, x, 12);
  const mask =
    'M13.4 11.6C14.2 9.6 16.6 9 18.8 9.8C20.6 10.4 21.6 12.2 22.2 14C21 15 20 15.8 19.2 16.8C17.6 16.8 13 15.4 13.4 11.6z' +
    eye(-1.15, 16.4);
  const otherMask =
    'M10.6 11.6C9.8 9.6 7.4 9 5.2 9.8C3.4 10.4 2.4 12.2 1.8 14C3 15 4 15.8 4.8 16.8C6.4 16.8 11 15.4 10.6 11.6z' +
    eye(1.15, 7.6);
  const pale =
    'M13.4 11.6C14.2 9.6 16.4 9.2 18.2 10C19.6 10.6 20.2 12 20.4 13.6C19.8 14.4 19 15.2 18.2 15.8C16.4 16 13 15 13.4 11.6z' +
    eye(-1.15, 16.4);
  const otherPale =
    'M10.6 11.6C9.8 9.6 7.6 9.2 5.8 10C4.4 10.6 3.8 12 3.6 13.6C4.2 14.4 5 15.2 5.8 15.8C7.6 16 11 15 10.6 11.6z' +
    eye(1.15, 7.6);
  const nose = path(
    [
      [9.8, 16.6],
      [14.2, 16.6],
      [12, 19.4],
    ],
    evenRadius(p, 0.8),
  );
  const stripe = 'M11.1 5.4H12.9L12.5 9.4H11.5z';
  return {
    body: [
      'M12 5.2C13.6 5.2 14.8 5 15.8 4.4C17 2.8 18.8 1.8 20.6 1.8C21.4 3.8 21.4 6.4 20.6 8.6C21.2 10.4 21.8 12.2 22.6 14C21.4 15 20.4 15.8 19.4 16.8C17.6 19.8 15 22 12 22C9 22 6.4 19.8 4.6 16.8C3.6 15.8 2.6 15 1.4 14C2.2 12.2 2.8 10.4 3.4 8.6C2.6 6.4 2.6 3.8 3.4 1.8C5.2 1.8 7 2.8 8.2 4.4C9.2 5 10.4 5.2 12 5.2z',
    ],
    dots: [mask, otherMask, nose, ...(p.simple ? [] : [stripe])],
    selected: { dots: [pale, otherPale, nose] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'raccoon', 'racoon', 'trash panda', 'masked animal', 'ringed tail', 'curious', 'sly',
    'night animal', 'forest animal', 'animal face', 'bandit mask', 'steals trash',
    'knocked over my bin', 'black around the eyes', 'little thief', 'raccoon face',
    'washes its food', 'wearing a mask', 'guardians of the galaxy', 'striped tail',
    'digs through garbage', 'north american animal', 'looks like a burglar', 'washes food',
    'sneaky at night', 'black eye mask',
  ],
  tr: [
    'rakun', 'maskeli hayvan', 'gözü bantlı hayvan', 'gri hayvan', 'çizgili kuyruk', 'meraklı',
    'sinsi', 'çöp karıştıran', 'yabani hayvan', 'orman hayvanı', 'gece hayvanı', 'sevimli hırsız',
    'hayvan yüzü', 'rakun yüzü', 'gözlerinin etrafı siyah', 'çöpü deviren', 'maskeli hırsız',
    'karadeniz rakunu', 'gözünde maske olan', 'maske takmış gibi', 'çöpten yiyen',
    'kuyruğu halkalı', 'elleriyle yemek yıkayan', 'çöp pandası', 'galaksinin koruyucuları',
    'ev kedisine benzeyen yabani', 'gece çöpleri dağıtan', 'hırsız kılıklı', 'siyah göz bantlı',
    'meraklı elli', 'yaramaz orman hayvanı', 'kuyruğu çizgili',
  ],
};
