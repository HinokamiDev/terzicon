import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Surfing', tr: 'Sörf' },
  topic: 'Games and culture',
  sectors: ['travel', 'health'],
  words: {
    en: ['surf', 'surfer', 'surfboard', 'ride a wave'],
    tr: ['sörf yapmak', 'sörfçü', 'sörf tahtası', 'dalga sörfü'],
  },
};

export function draw(p) {
  const a = round(2 + capInset(p));
  const b = round(22 - capInset(p));
  return {
    solid: [
      circle(13.6, 4, 2.2),
      'M2.4 16.2C8 16.2 15 14.4 20.6 10.6C21.5 10 22.2 10.6 21.7 11.4C18.8 15.6 12 18 6.2 17.8C4.4 17.7 3 17.2 2.4 16.2z',
    ],
    lines: [
      line(
        [
          [11.8, 7.6],
          [9.2, 10.8],
          [12.6, 12.4],
          [12, 16],
        ],
        evenRadius(p, 0.8),
      ),
      'M9.2 10.8L7.2 16.2',
      line(
        [
          [5.4, 8.4],
          [11.8, 7.6],
          [17.6, 8.2],
        ],
        evenRadius(p, 0.8),
      ),
      `M${a} 21.2C3.8 21.2 4.4 20 6.4 20S9.4 21.2 11.4 21.2S14.4 20 16.4 20S19.8 21.2 ${b} 21.2`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'catch a wave', 'big waves', 'surf lesson', 'surf school', 'water sport', 'standing on a board',
    'summer sport', 'surf spot', 'beach life', 'surf camp', 'ocean waves', 'wetsuit',
    'learn to surf', 'board rental', 'good waves today', 'hang ten', 'windsurfing', 'wipeout',
    'longboard', 'boogie board', 'paddle out', 'surf forecast', 'surfer dude', 'balancing on water',
    'shred the waves', 'fell off the board', 'surf shop', 'wax the board',
  ],
  tr: [
    'dalgaya binmek', 'dalga yakalamak', 'sörf dersi', 'sörf okulu', 'su sporları',
    'tahta üstünde denizde', 'yaz sporu', 'sörf kampı', 'tahta kiralama', 'büyük dalgalar',
    'denizde ayakta kaymak', 'dalgalı deniz', 'sörf kursu', 'dalga var mı', 'okyanus dalgası',
    'sörf yapılacak yerler', 'sörfing', 'sörfçü çocuk', 'alaçatı', 'rüzgar sörfü',
    'dalga üstünde duran adam', 'tahtayla denize açıldım', 'tahtadan düştüm', 'hawaii sporu',
    'kısa tahta uzun tahta', 'dalga tahmini', 'kürek sörfü', 'sörf hocası', 'sahilde tahta taşıyan',
    'dalgayı kaçırdım', 'neopren kıyafet', 'bali tatili',
  ],
};
