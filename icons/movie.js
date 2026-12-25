import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Movie', tr: 'Film' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['cinema', 'clapperboard', 'trailer', 'series', 'film'],
    tr: ['sinema', 'dizi', 'klaket', 'vizyon', 'fragman'],
  },
  aliases: { sfSymbols: ['film', 'movieclapper'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.4, 10.4, 0],
          [21.6, 10.4, 0],
          [21.6, 21.6],
          [2.4, 21.6],
        ],
        evenRadius(p, 2.2),
      ),
      path(
        [
          [2.2, 6.6],
          [20.4, 2.2],
          [21.4, 6],
          [3.2, 10.4],
        ],
        evenRadius(p, 0.9),
      ),
    ],
    details: ['M8.2 4L10.2 9M14 2.6L16 7.6'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what to watch tonight', 'im bored', 'lets see a movie', 'board that claps',
    'director says action', 'lights camera action', 'tv show', 'documentary', 'watch online',
    'film recommendation', 'shooting a video', 'movie night', 'cinema', 'movie', 'movie theater',
    'screening', 'showtimes', 'movie ticket', 'projector', 'big screen', 'picture house',
    'entertainment', 'watch a movie',
  ],
  tr: [
    'bu akşam ne izlesek', 'canım sıkıldı bir şey izleyeyim', 'sinemaya gidelim mi',
    'yönetmenin vurduğu tahta', 'çekim tahtası', 'siyah beyaz çizgili tahta', 'kayıt motor',
    'oyuncular', 'belgesel', 'yerli dizi', 'film önerisi', 'çevrimiçi izle',
    'patlamış mısır eşliğinde', 'yönetmen', 'prodüksiyon', 'sinema', 'film', 'film izle',
    'sinema salonu', 'vizyondakiler', 'perde', 'sinema bileti', 'gösterim', 'film makarası',
    'projeksiyon', 'filme gidelim', 'seans saatleri', 'eğlence', 'sinema işareti',
  ],
};
