import { circle } from '#draw';

export const about = {
  name: { en: 'Basketball', tr: 'Basketbol' },
  topic: 'Games and culture',
  sectors: ['baby', 'books'],
  words: {
    en: ['hoop', 'ball game', 'court', 'sports'],
    tr: ['basket topu', 'pota', 'maç', 'spor salonu'],
  },
  aliases: { sfSymbols: ['basketball'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: [
      'M12 2V22M2 12H22',
      'M4.6 4.6A10.6 10.6 0 0 1 4.6 19.4M19.4 4.6A10.6 10.6 0 0 0 19.4 19.4',
    ].slice(0, 2),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'three pointer', 'bounce a ball', 'ball through the hoop', 'tall players game',
    'ball with lines', 'basketball shoes', 'basketball jersey', 'book a court', 'team sport',
    'school team', 'score points', 'basketball player', 'basketball', 'hoops', 'ball', 'slam dunk',
    'dribble', 'court', 'hoop', 'sport', 'orange ball', 'bball', 'basketball game', 'shoot hoops',
    'league',
  ],
  tr: [
    'çemberden geçir', 'sayı at', 'üçlük', 'üç sayılık atış', 'potaya at', 'sektirilen top',
    'çizgili turuncu top', 'basket forması', 'basketçi', 'basket kursu', 'saha kirala',
    'okul takımı', 'uzun boylu sporu', 'top oyunu', 'basket ayakkabısı', 'basketbol',
    'basketbol topu', 'basket topu', 'basket', 'pota', 'turuncu top', 'basket maçı', 'smaç',
    'basket atmak', 'spor', 'top sektirmek', 'basketbol sahası', 'spor salonu', 'basketbol ligi',
    'basket oynamak',
  ],
};
