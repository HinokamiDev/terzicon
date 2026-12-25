import { circle, ground, path } from '#draw';

export const about = {
  name: { en: 'Door', tr: 'Kapı' },
  topic: 'Home and electronics',
  sectors: ['home', 'travel'],
  words: {
    en: ['entrance', 'room', 'doorway', 'exit door'],
    tr: ['oda', 'giriş kapısı', 'dışarı çık', 'kapı teslimi'],
  },
  aliases: { sfSymbols: ['door.left.hand.closed'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 2],
          [19, 2],
          [19, 21.4, 0],
          [5, 21.4, 0],
        ],
        p,
      ),
    ],
    lines: [ground(p)],
    dots: [circle(15, 12.4, 1.4)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'let me in', 'way in', 'way out', 'opens and closes', 'rectangle with a knob',
    'front of my house', 'wooden door', 'interior doors', 'room number', 'threshold',
    'leave the room', 'entry', 'door', 'doorway', 'front door', 'entrance door', 'room door',
    'closed door', 'door handle', 'open the door', 'gate', 'entry point', 'doors',
    'at your doorstep', 'knock on the door',
  ],
  tr: [
    'içeri girmek istiyorum', 'buradan girilir', 'buradan çıkılır', 'evimin önü',
    'tokmaklı dikdörtgen', 'açılıp kapanan', 'evin girişi', 'anahtarla açılan', 'ahşap kapı',
    'amerikan kapı', 'oda numarası', 'eşik', 'antre', 'kapı', 'oda kapısı', 'giriş kapısı',
    'dış kapı', 'kapalı kapı', 'kapı kolu', 'ev kapısı', 'kapıyı aç', 'kapıyı kapat',
    'içeri girilen yer', 'kapıdan teslim', 'kapıya kadar', 'odalar', 'kapımı çalan var',
    'çelik kapı', 'kapı modelleri',
  ],
};
