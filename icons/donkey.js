import { circle, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Donkey', tr: 'Eşek' },
  topic: 'Weather and nature',
  sectors: ['travel', 'food', 'books'],
  words: {
    en: ['burro', 'mule', 'pack animal'],
    tr: ['merkep', 'sıpa', 'katır', 'yük hayvanı'],
  },
};

/** Ears as long as the head, a tuft between them and a long pale muzzle. */
export function draw(p) {
  const ear = 'M14.6 7.9C14.6 5 16.4 2.6 19.6 1.6C21.2 4.4 20.6 8 17.6 10.2z';
  // Small drawings have a wider face, so that eyes and nostrils stand free of the outline.
  const face = p.simple
    ? 'M12 7.3C13 7.3 13.8 7.4 14.6 7.6C14.6 4.9 16.4 2.6 19.6 1.6C21.2 4.4 20.7 7.9 17.9 10C18.4 11.7 18.1 13.3 17.7 14.8C18.3 15.9 18.6 17 18.4 18.2C18 21 15.4 22.4 12 22.4C8.6 22.4 6 21 5.6 18.2C5.4 17 5.7 15.9 6.3 14.8C5.9 13.3 5.6 11.7 6.1 10C3.3 7.9 2.8 4.4 4.4 1.6C7.6 2.6 9.4 4.9 9.4 7.6C10.2 7.4 11 7.3 12 7.3z'
    : 'M12 7.6C13 7.6 13.8 7.7 14.6 7.9C14.6 5 16.4 2.6 19.6 1.6C21.2 4.4 20.6 8 17.6 10.2C18.4 11.8 17.8 13.6 17.4 15.2C18 16.2 18.2 17.2 18 18.4C17.6 21 15.2 22.4 12 22.4C8.8 22.4 6.4 21 6 18.4C5.8 17.2 6 16.2 6.6 15.2C6.2 13.6 5.6 11.8 6.4 10.2C3.4 8 2.8 4.4 4.4 1.6C7.6 2.6 9.4 5 9.4 7.9C10.2 7.7 11 7.6 12 7.6z';
  return {
    body: [face],
    details: [p.simple ? 'M4 14.6H20' : 'M4 15.8H20'],
    // Small drawings fill the ears, where a sliver of light would be left.
    solid: p.simple
      ? [ear, mirrorPath(ear)]
      : ['M9.4 8.4C10.8 7.4 13.2 7.4 14.6 8.4C13.9 9.8 13.1 11 12 12.2C10.9 11 10.1 9.8 9.4 8.4z'],
    dots: p.simple
      ? [
          circle(10.1, 11.5, 0.85),
          circle(13.9, 11.5, 0.85),
          circle(10.4, 17.9, 0.75),
          circle(13.6, 17.9, 0.75),
        ]
      : [
          circle(9.8, 12.7, 1),
          circle(14.2, 12.7, 1),
          circle(10.3, 18.5, 0.9),
          circle(13.7, 18.5, 0.9),
        ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'donkey', 'burro', 'mule', 'hinny', 'long ears', 'braying', 'pack animal', 'stubborn',
    'donkey ride', 'beast of burden', 'hee haw', 'carries heavy loads', 'donkey milk',
    'long eared farm animal', 'stubborn as a mule', 'nativity animal', 'little donkey',
    'small horse long ears', 'eeyore', 'democrat symbol', 'refuses to move', 'grey farm animal',
    'village transport', 'greek island ride', 'small stubborn horse', 'carries baskets',
  ],
  tr: [
    'eşek', 'merkep', 'sıpa', 'katır', 'uzun kulaklı hayvan', 'anırmak', 'inatçı eşek',
    'yük hayvanı', 'eşek sütü', 'köy eşeği', 'gri hayvan', 'karakaçan', 'binek hayvanı',
    'eşek turu', 'eşek gibi çalışmak', 'eşek inadı', 'nasreddin hocanın eşeği', 'ai ai',
    'semer vurulan', 'eşek yavrusu', 'yük taşıyan gri hayvan', 'kısa boylu ata benzeyen',
    'adaların binek hayvanı', 'yürümeyen inatçı hayvan', 'sırtında heybe', 'köyde odun taşıyan',
    'kulakları dik ve uzun', 'eşekler', 'kıbrıs karpaz hayvanı', 'at gibi ama küçük',
    'amerikan demokratların simgesi', 'inat eden', 'eşeğe binmek',
  ],
};
