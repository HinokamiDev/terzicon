import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Bird', tr: 'Kuş' },
  topic: 'Weather and nature',
  sectors: ['home', 'books'],
  words: {
    en: ['sparrow', 'songbird', 'pet bird', 'birdwatching'],
    tr: ['serçe', 'muhabbet kuşu', 'kuş gözlemi', 'kanarya'],
  },
};

/** Small songbird on its legs, tail down. */
export function draw(p) {
  const foot = round(22 - capInset(p));
  return {
    body: [
      'M4.8 8.4C4.8 5 7.2 2.6 10.2 2.6C13.2 2.6 15.2 4.8 15.6 7.6C16 10 18 11.4 22 11.8C22 16 18.6 19 13.2 19C8.2 19 4.8 16 4.8 11.4z',
    ],
    solid: ['M5.4 6L1.8 8.6L5.4 10.2z'],
    dots: [circle(9.6, 7.8, 1.3)],
    details: p.simple ? null : ['M9.8 11.4C9.8 15.4 15.4 16.6 18.6 11.6'],
    lines: [`M10.6 18V${foot}M14.6 18V${foot}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bird', 'birds', 'little bird', 'birdie', 'chirp', 'sparrow', 'flying animal', 'free as a bird',
    'songbird', 'pet bird', 'bird food', 'bird cage', 'birdwatching', 'canary', 'parakeet',
    'early bird', 'birdsong', 'tweet tweet', 'sings on a branch', 'small thing with wings',
    'found a baby bird', 'budgie', 'robin', 'swallow', 'nest', 'aviary', 'feathered friend',
    'avian vet', 'migrating',
  ],
  tr: [
    'kuş', 'kuşlar', 'küçük kuş', 'uçan hayvan', 'serçe', 'cik cik', 'kuş gibi özgür', 'cıvıltı',
    'kuş yemi', 'muhabbet kuşu', 'kanarya', 'güvercin', 'kuş besliyorum', 'kuş kafesi',
    'kuş gözlemciliği', 'kuş sesi', 'minik kuş', 'erken kalkan', 'dalda öten',
    'kanatlı küçük hayvan', 'gagalı kanatlı', 'balkona konan', 'yuvadan düşmüş yavru',
    'uçup gitmek', 'papağan', 'bülbül', 'saka', 'kırlangıç', 'kuşçu', 'kuş yuvası',
    'veteriner kanatlı', 'göçmen',
  ],
};
