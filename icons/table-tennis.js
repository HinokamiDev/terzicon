import { circle, evenRadius, movePath, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Table tennis', tr: 'Masa tenisi' },
  topic: 'Games and culture',
  sectors: ['books', 'baby', 'health'],
  words: {
    en: ['ping pong', 'paddle and ball', 'table tennis bat'],
    tr: ['pinpon', 'ping pong', 'pinpon raketi', 'raket ve top'],
  },
};

export function draw(p) {
  const place = (data) => movePath(rotatePath(data, 45), -0.5, 1, 0.95);
  return {
    // The rubber is solid; an outline with a handle would be a magnifier.
    solid: [
      place(
        'M4.9 9.6C4.5 8.6 4.4 7.6 4.4 6.6C4.4 2.4 7.6 -0.8 12 -0.8C16.4 -0.8 19.6 2.4 19.6 6.6C19.6 7.6 19.5 8.6 19.1 9.6z',
      ),
      place(
        path(
          [
            [5.8, 11.4, 0.2],
            [18.2, 11.4, 0.2],
            [14.2, 15.8, 0.8],
            [14.2, 23.4],
            [9.8, 23.4],
            [9.8, 15.8, 0.8],
          ],
          evenRadius(p, 1.4),
        ),
      ),
      circle(18.4, 19.2, 2.5),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'table tennis', 'ping pong paddle', 'racket and ball', 'ping pong ball', 'game room',
    'play ping pong', 'serve', 'table tennis table', 'office ping pong', 'spin serve',
    'rubber paddle', 'ping pong match', 'table tennis tournament', 'small white ball',
    'break room game', 'tennis on a table', 'tiny racket', 'wooden paddle red rubber', 'pingpong',
    'wiff waff', 'backhand', 'smash it back', 'rec room', 'hotel activities', 'celluloid ball',
    'net on a table', 'eleven points',
  ],
  tr: [
    'masa tenisi', 'pinpon topu', 'masa tenisi maçı', 'kırmızı raket', 'küçük beyaz top',
    'tenis masası', 'pinpon oynamak', 'turnuva raketi', 'yuvarlak raket', 'pinpon masası',
    'masa tenisi turnuvası', 'ofiste pinpon', 'servis atmak', 'kısa saplı raket', 'falsolu servis',
    'masa tenisi kursu', 'kısa saplı yuvarlak raket', 'küçük raketle oynanan',
    'masada oynanan tenis', 'pimpon', 'pin pon', 'file gerili masa', 'lastik kaplı raket',
    'yirmi bir sayı', 'çin sporu', 'okul bahçesindeki masa', 'otelde masa tenisi', 'kantinde maç',
    'penhold',
  ],
};
