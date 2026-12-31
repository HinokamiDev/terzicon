import { circle } from '#draw';

export const about = {
  name: { en: 'Unicorn', tr: 'Tek boynuzlu at' },
  topic: 'Weather and nature',
  sectors: ['baby', 'books', 'finance'],
  words: {
    en: ['magical horse', 'fairytale horse', 'startup unicorn'],
    tr: ['unicorn', 'boynuzlu at', 'masal atı', 'sihirli at'],
  },
};

/** Long horn on the forehead, mane in soft curls. */
export function draw() {
  return {
    body: [
      'M12.4 6.6L14.8 3.8L15.6 7.4C18 9.6 19 14 19 22H10.4C10.4 19.4 12.4 18 12.2 15C11.2 15.8 10.2 16 9.2 16.4L7.4 18.4C6.4 19.4 4.8 19.4 3.8 18.4C2.6 17.2 2.6 15.8 3.2 14.6L7 9C8 7.6 9.8 6.6 12.4 6.6z',
    ],
    solid: [
      'M7.4 8.6L3.4 1.8L4 1.6L10.8 7z',
      'M15 5C18 4 20.4 5.4 20.8 8C22.6 9.4 23 11.8 21.8 13.8C23 16 22.8 18.6 21 20.6C20.2 21.4 19 21.8 17.6 22C18.4 16 17.6 11 15 7z',
    ],
    dots: [circle(9.6, 11.2, 1.2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'unicorn', 'magical horse', 'one horn', 'horse with a horn', 'fantasy', 'mythical', 'rainbow',
    'dreamy', 'unique', 'enchanted', 'startup unicorn', 'fairytale horse', 'legendary',
    'billion dollar startup', 'unicorn party', 'believe in magic', 'sparkly horse', 'one of a kind',
    'girls birthday theme', 'horn on forehead', 'rainbow mane', 'sparkles and glitter',
    'my little pony', 'billion valuation', 'imaginary horse', 'white magical animal',
    'kids bedroom theme', 'scotland animal', 'rare find',
  ],
  tr: [
    'tek boynuzlu at', 'unicorn', 'boynuzlu at', 'sihirli at', 'masal atı', 'fantastik hayvan',
    'gökkuşağı atı', 'efsanevi', 'eşsiz', 'büyülü', 'çocuk odası', 'milyar dolarlık girişim',
    'tek boynuz', 'rüya gibi', 'alnında boynuz olan at', 'unicorn doğum günü', 'unicorn şirket',
    'peri masalı', 'yunikorn', 'alnı boynuzlu', 'pembe yeleli', 'gökkuşağı yeleli',
    'kız çocuk odası', 'peluş boynuzlu at', '1 milyar dolar değerleme', 'milyar dolarlık şirket',
    'başarılı girişim', 'hayali at', 'sim ve parıltı', 'efsane at', 'boynuzlu beyaz at', 'unikorn',
    'kız çocuk partisi',
  ],
};
