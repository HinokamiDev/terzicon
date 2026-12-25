import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Scarf', tr: 'Atkı' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['muffler', 'shawl', 'neck warmer', 'winter accessory'],
    tr: ['kaşkol', 'şal', 'boyunluk', 'kışlık aksesuar'],
  },
};

/** The loop around a neck, seen from the front. The front end is longer, or it turns into a stool. */
export function draw(p) {
  const c = capInset(p);
  // The inner edge runs the other way round, which leaves the opening for the neck.
  const loop =
    'M12 2C18 2 21.8 3.8 21.8 6.8S18 11.8 12 11.8S2.2 9.6 2.2 6.8S6 2 12 2z' +
    'M12 4.6C8.4 4.6 6 5.2 6 6.2S8.4 7.8 12 7.8S18 7.2 18 6.2S15.6 4.6 12 4.6z';
  const front = [
    [6.4, 10, 0],
    [14, 10.8, 0],
    [12.4, 19, 0.4],
    [4.4, 17.6, 0.4],
  ];
  const fringe = [[5.6, 17.4], ...(p.simple ? [] : [[8.3, 18]]), [11.2, 18.6]]
    .map(([x, y]) => `M${x} ${y}L${round(x - 0.7)} ${round(y + 4 - c)}`)
    .join('');
  return {
    body: [
      path(front, evenRadius(p, 0.8)),
      path(
        [
          [13, 10, 0],
          [19.4, 9, 0],
          [21.6, 16.2, 0.4],
          [15.2, 18, 0.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    solid: [loop],
    gap: ['M14 9L15.4 9.2L13.4 20L12 19.8z'],
    lines: [fringe],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scarf', 'muffler', 'neck warmer', 'shawl', 'winter accessory', 'wool scarf', 'bundle up',
    'cold weather', 'knitwear', 'neckwear', 'wrap up warm', 'fan scarf', 'cashmere scarf',
    'knitted scarf', 'cold neck', 'fringed scarf', 'its freezing outside', 'wrap for your throat',
    'grandma knitted it', 'winter thing around your neck', 'football scarf', 'pashmina', 'stole',
    'snood', 'plaid scarf', 'fringe at the ends', 'cold weather accessories', 'foulard',
  ],
  tr: [
    'atkı', 'boyun atkısı', 'kaşkol', 'fular', 'şal', 'kışlık aksesuar', 'boynum üşüyor',
    'sıkı giyin', 'yün atkı', 'boyunluk', 'taraftar atkısı', 'örgü atkı', 'soğuktan korunma',
    'kaşmir atkı', 'püsküllü atkı', 'boyna dolanan', 'boğazım ağrıyor üşütmüşüm',
    'hava soğudu dışarı çıkıyorum', 'maça giderken takılan', 'annemin ördüğü',
    'kışın boğaza sarılan', 'ucu saçaklı', 'eşarp', 'poşu', 'ekose atkı', 'boyun bağı yün',
    'atkı bere takımı', 'takım atkısı', 'iki şiş bir yumak', 'ipek fular', 'kışlıklar',
  ],
};
