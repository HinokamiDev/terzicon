import { ellipse } from '#draw';

export const about = {
  name: { en: 'Snake', tr: 'Yılan' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books', 'baby'],
  words: {
    en: ['serpent', 'viper', 'cobra', 'python'],
    tr: ['engerek', 'kobra', 'piton', 'sürüngen'],
  },
};

/** Coiled up, with a wedge of a head and a forked tongue. */
export function draw(p) {
  return {
    body: [
      'M8 11.4H16A3.2 3.2 0 0 1 16 17.8H8A3.2 3.2 0 0 1 8 11.4z',
      'M5.1 15.8H18.9A3.1 3.1 0 0 1 18.9 22H5.1A3.1 3.1 0 0 1 5.1 15.8z',
    ],
    solid: [
      'M19.2 15C20.8 10 20 2.9 14.6 2.7C13.8 2.7 13.2 1.8 12 1.9C10.4 2 7.8 4.4 7.4 5.3C7.1 6 7.4 6.5 8.2 6.8C9.8 7.4 12.2 8.4 13.2 7.6C13.7 7.1 13.8 6 14.6 6.1C17 6.3 18.4 10 17.4 14z' +
        (p.simple ? '' : ellipse(0.75, 0.75, 0, 11.2, 4.7)),
    ],
    fineLines: ['M8 6.1L4.6 6.9L2.6 5.8M4.6 6.9L3.2 8.8'],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'snake', 'serpent', 'cobra', 'python', 'venomous', 'viper', 'snake game', 'slither',
    'forked tongue', 'year of the snake', 'coiled', 'rattlesnake', 'hiss', 'snake bite',
    'snakeskin', 'legless reptile', 'boa', 'snakes and ladders', 'afraid of snakes',
    'sheds its skin', 'nokia game', 'long no legs', 'sticks tongue out', 'slithering',
    'poisonous bite', 'garden of eden', 'hidden in grass', 'crawls on belly', 'ssss', 'medusa hair',
  ],
  tr: [
    'yılan', 'kıvrılan hayvan', 'engerek', 'kobra', 'zehirli hayvan', 'çatal dil', 'piton',
    'yılan oyunu', 'sinsi', 'yılan yılı', 'tıslayan', 'yılan ısırdı', 'çöreklenmiş yılan',
    'çıngıraklı yılan', 'yılan derisi', 'ayaksız sürüngen', 'deri değiştiren', 'yılan hikayesi',
    'yılan var mı', 'boa yılanı', 'nokia oyunu', 's çizerek ilerleyen', 'dilini çıkaran',
    'bacaksız uzun hayvan', 'sürünen', 'otların arasındaki', 'zehirleyen',
    'tıp sembolündeki hayvan', 'adem ile havva', 'kavalla oynatılan', 'şahmeran', 'yılanlar',
    'tısss', 'yerde kıvrılan',
  ],
};
