import { circle, path } from '#draw';

export const about = {
  name: { en: 'Game controller', tr: 'Oyun kolu' },
  label: { en: 'Gaming', tr: 'Oyun' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'books'],
  words: { en: ['gamepad', 'game', 'gaming', 'console'], tr: ['oyun', 'konsol', 'oyun konsolu'] },
  aliases: { sfSymbols: ['gamecontroller'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.4, 5.6],
          [17.6, 5.6],
          [20.4, 8],
          [21.9, 17.4],
          [19.2, 19.4],
          [15.6, 15.4, 0.6],
          [8.4, 15.4, 0.6],
          [4.8, 19.4],
          [2.1, 17.4],
          [3.6, 8],
        ],
        { ...p, radius: Math.max(p.radius, 0.6) },
      ),
    ],
    details: p.simple ? ['M8.6 8.6V12.4M6.7 10.5H10.5'] : ['M8.4 8.4V12.6M6.3 10.5H10.5'],
    dots: [circle(15.2, 11.9, 1.15), circle(17.2, 9.2, 1.15)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'game controller', 'gaming', 'games', 'console', 'video games', 'controller', 'play games',
    'joypad', 'gamer', 'game console', 'im bored', 'hold with two hands', 'esports', 'play now',
    'buttons and sticks', 'level up', 'racing game', 'play with friends', 'wireless pad',
    'fun and games', 'win by playing', 'video game', 'play', 'games section', 'entertainment',
  ],
  tr: [
    'oyun kolu', 'oyun', 'gamepad', 'konsol', 'joystick', 'oyun konsolu', 'oyunlar',
    'oyun oynamak istiyorum', 'kumanda kolu', 'video oyunu', 'oyun aksesuarı', 'oyuncu',
    'eğlence oyun', 'tuşlu oyun kumandası', 'canım sıkıldı', 'arcade', 'arkadaşlarla kapışmak',
    'çocuğa oyun makinesi', 'iki elle tutulan', 'oyun makinesi', 'oyun salonu', 'seviye atla',
    'hemen oyna', 'e spor', 'kumandayla oynanan', 'yarış oyunu', 'analog çubuklar',
    'eğlenmek istiyorum', 'kablosuz kol', 'oyna kazan', 'oyun hediyesi', 'oyun kumandası',
    'kumanda', 'oyun oyna', 'tuşlu kumanda', 'konsol kolu', 'oyun bölümü', 'eğlence',
    'kablosuz kumanda oyun', 'oyunsever',
  ],
};
