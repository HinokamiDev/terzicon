import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Dog', tr: 'Köpek' },
  topic: 'Weather and nature',
  sectors: ['home', 'travel'],
  words: {
    en: ['pet', 'dog food', 'puppy', 'pet friendly'],
    tr: ['evcil hayvan', 'köpek maması', 'pet shop', 'hayvan dostu', 'can dost'],
  },
  aliases: { sfSymbols: ['dog'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6, 3.4, { radius: 3 }],
          [18, 3.4, { radius: 3 }],
          [18.4, 21.6, { radius: 6.2 }],
          [5.6, 21.6, { radius: 6.2 }],
        ],
        p,
      ),
    ],
    solid: [
      'M7.4 3.2C4.4 2.4 2 4.6 2 8.2C2 11 2.6 13.6 4 13.6C6.2 13.6 7.6 8 7.4 3.2z',
      'M16.6 3.2C19.6 2.4 22 4.6 22 8.2C22 11 21.4 13.6 20 13.6C17.8 13.6 16.4 8 16.6 3.2z',
    ],
    dots: [
      circle(9.6, 11, 1.3),
      circle(14.4, 11, 1.3),
      path(
        [
          [10, 14.6],
          [14, 14.6],
          [12, 17],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'food for my dog', 'can i bring my dog', 'are dogs allowed', 'dogs welcome', 'pets allowed',
    'pet friendly hotel', 'barking animal', 'woof', 'doggy', 'doggie', 'pup', 'mans best friend',
    'loyal friend', 'floppy ears', 'dog leash', 'dog walking', 'dog walker', 'dog training',
    'adopt a dog', 'kennel', 'vet', 'pet supplies',
  ],
  tr: [
    'köpeğime mama alacağım', 'köpeğimle gelebilir miyim', 'evcil hayvan kabul edilir mi',
    'evcil hayvan dostu otel', 'köpek girebilir mi', 'havlayan hayvan', 'hav hav', 'kuçu kuçu',
    'kuçu', 'yavru köpek', 'sadık dost', 'dört ayaklı dost', 'patili', 'sarkık kulaklı',
    'insanın en iyi dostu', 'köpek tasması', 'gezdirme kayışı', 'köpek gezdirme', 'köpek oteli',
    'köpek eğitimi', 'köpek sahiplen', 'barınaktan sahiplenme', 'çoban köpeği', 'köpek ürünleri',
    'veteriner',
  ],
};
