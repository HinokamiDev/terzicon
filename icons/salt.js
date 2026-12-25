import { circle, evenRadius, movePath, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Salt', tr: 'Tuz' },
  topic: 'Food and drink',
  sectors: ['food', 'home'],
  words: { en: ['salt shaker', 'seasoning', 'sodium'], tr: ['tuzluk', 'baharatlık', 'sofra tuzu'] },
};

export function draw(p) {
  const turn = (d) => movePath(rotatePath(d, -135), 3.2, 1, 0.86);
  // Runs the other way round than the lid, which cuts the hole out of it.
  const hole = (x, y) =>
    `M${x - 0.95} ${y}A0.95 0.95 0 0 0 ${x + 0.95} ${y}A0.95 0.95 0 0 0 ${x - 0.95} ${y}z`;
  return {
    body: [
      turn(
        path(
          [
            [7, 9.8, 0],
            [17, 9.8, 0],
            [18.2, 21.6],
            [5.8, 21.6],
          ],
          evenRadius(p, 2),
        ),
      ),
    ],
    solid: [
      turn(
        'M6.2 8.2C6.2 4.4 8.6 1.8 12 1.8C15.4 1.8 17.8 4.4 17.8 8.2z' +
          (p.simple ? '' : hole(9.4, 5.6) + hole(12, 4) + hole(14.6, 5.6)),
      ),
      ...[
        [3.1, 15],
        [5.4, 18.4],
        [3.1, 21.4],
        [8.8, 21.2],
      ].map(([x, y]) => circle(x, y, 1.1)),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'salt', 'salt shaker', 'salty', 'shaker', 'seasoning', 'table salt', 'sodium', 'sprinkle salt',
    'condiment shaker', 'season to taste', 'salt content', 'low salt', 'pinch of salt',
    'add some salt', 'pass the salt', 'sea salt', 'pepper shaker', 'too salty',
    'high blood pressure diet', 'food tastes bland', 'forgot the salt', 'himalayan salt',
    'rock salt', 'iodized', 'shake it over food', 'on the table with pepper', 'sodium chloride',
    'watching my blood pressure', 'brine', 'salt free option', 'seasoning jar',
  ],
  tr: [
    'tuz', 'tuzluk', 'baharatlık', 'tuz serpmek', 'tuzlu', 'sofra tuzu', 'delikli kapaklı şişe',
    'çeşni', 'mutfak tuzu', 'tuz oranı', 'tuzsuz', 'baharat serpme', 'sodyum', 'lezzet katmak',
    'biraz tuz ekle', 'bir tutam tuz', 'tuzu uzatır mısın', 'tuzu eksik', 'deniz tuzu',
    'karabiberlik', 'çok tuzlu olmuş', 'tuzsuz diyet', 'yemek tatsız olmuş', 'tuz atmayı unuttum',
    'masadaki serpme kabı', 'himalaya tuzu', 'kaya tuzu', 'tansiyon hastasına yasak', 'iyotlu tuz',
    'yemeklik tuz', 'lokanta masası', 'sodyum klorür', 'turşu tuzu', 'baharatlar', 'tat ver',
    'dirsekten tuz serpmek', 'tuzsuz seçenek',
  ],
};
