import { circle, sparkle } from '#draw';

export const about = {
  name: { en: 'Crystal ball', tr: 'Kristal küre' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['fortune teller', 'fortune telling', 'magic ball'],
    tr: ['fal küresi', 'falcı', 'sihirli küre'],
  },
};

export function draw(p) {
  // The stand is a cup that holds the ball.
  const stand =
    'M4.4 14.6A9.2 9.2 0 0 0 19.6 14.6L20 16C19.4 18 17.6 18.8 17.6 19.8L18.8 22H5.2L6.4 19.8C6.4 18.8 4.6 18 4 16z';
  return {
    body: [circle(12, 9.4, 7.5)],
    dots: [
      sparkle(p.simple ? 12 : 11, p.simple ? 9.4 : 10.2, p.simple ? 4 : 3.8),
      p.simple ? '' : circle(15, 6.6, 1),
    ].filter(Boolean),
    solid: [stand],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crystal ball', 'predict', 'prediction', 'forecast future', 'psychic', 'see the future',
    'clairvoyant', 'mystic', 'oracle', 'divination', 'what will happen next', 'tell my fortune',
    'future trends', 'wizard', 'mystery', 'predict the future', 'glass ball on stand', 'forecast',
    'prophecy', 'tarot reader', 'wizard ball', 'what will happen', 'fortune app',
  ],
  tr: [
    'kristal küre', 'fal bakmak', 'geleceği görmek', 'kehanet', 'tahmin', 'öngörü',
    'gelecekte ne olacak', 'falım', 'medyum', 'geleceğim nasıl olacak', 'tarot', 'kahin',
    'bana ne olacak', 'gizemli', 'fal baktır', 'gelecek trendleri', 'geleceği gösteren cam',
    'fal baktırmak', 'falcı kadın', 'cam top ayaklı', 'ayaklık üstünde parlak top', 'tahmin yapmak',
    'yarın ne olacak', 'burç ve fal uygulaması', 'büyücünün topu', 'satış tahmini',
    'içi parlayan cam top', 'gaipten haber', 'gelecek tahmini', 'kahin topu',
  ],
};
