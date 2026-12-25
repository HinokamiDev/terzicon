import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Joystick', tr: 'Joystick' },
  topic: 'Games and culture',
  sectors: ['electronics', 'books'],
  words: {
    en: ['control stick', 'arcade stick', 'lever'],
    tr: ['oyun kolu', 'oyun çubuğu', 'atari kolu'],
  },
};

export function draw(p) {
  return {
    body: [circle(9.4, 6.5, 4.5), path(rect(2, 14.6, 20, 7.4), evenRadius(p, 2.6))],
    lines: ['M10 10.6L10.8 15'],
    solid: [path(rect(15, 12, 4.4, 3.4), evenRadius(p, 1.1))],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'control stick', 'arcade stick', 'retro game', 'gaming', 'flight stick', 'game machine',
    'lever', 'joystick', 'arcade', 'arcade machine', 'old school games', 'arcade hall',
    'ball top stick', 'flight simulator', 'retro console', 'stick and button', 'crane controls',
    'steer the drone', 'stick with a red ball', 'tilt it to move', 'insert coin', 'coin op',
    'claw machine', 'eighties games', 'game room lever', 'fighting game', 'wheelchair control',
    'pilot stick', 'high score',
  ],
  tr: [
    'joystick', 'oyun çubuğu', 'kumanda kolu', 'atari kolu', 'arcade', 'oyun salonu',
    'yönlendirme kolu', 'retro oyun', 'topuzlu kol', 'uçuş kolu', 'oyun makinesi',
    'drone kumandası', 'eski oyunlar', 'atari salonu', 'atari', 'nostaljik oyun', 'uçuş simülatörü',
    'kollu oyun makinesi', 'çubuklu kumanda', 'elde tutulan oyun şeyi', 'sağa sola yatırılan kol',
    'kırmızı topuzlu', 'jeton atılan makine', 'jetonlu oyun', 'coystik', 'coystick', 'cotistik',
    'commodore', 'vinç kumandası', 'oyuncak yakalama makinesi', 'tekerlekli sandalye kumandası',
    'seksenler oyunları',
  ],
};
