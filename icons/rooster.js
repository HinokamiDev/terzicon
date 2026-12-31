import { circle, round } from '#draw';

export const about = {
  name: { en: 'Rooster', tr: 'Horoz' },
  topic: 'Weather and nature',
  sectors: ['food', 'baby', 'books'],
  words: {
    en: ['cockerel', 'poultry', 'farm bird'],
    tr: ['ibikli', 'kümes hayvanı', 'erkek tavuk'],
  },
};

/** Upright comb and a fountain of tail feathers. */
export function draw(p) {
  const foot = round(21.8 - p.weight / 2);
  return {
    body: [
      'M4.8 10.4H11.8C12.2 11.8 13.2 12.4 14.8 12.4L18.8 12.6C18.8 16.2 16 18.8 12 18.8C7.6 18.8 4.4 16.2 4.4 12.6C4.4 11.8 4.6 11 4.8 10.4z',
    ],
    solid: [
      'M4.6 12.6C4.5 11.2 5 10 5 8.4C5 7.4 5.2 6.8 5.6 6.4C4.6 5.2 4.4 3.8 5 2.8C6 2.8 6.7 3.3 7 4.1C7.1 2.8 7.7 1.8 8.8 1.4C9.6 2.2 9.8 3.2 9.6 4.2C10.4 3.7 11.4 3.7 12.2 4.2C12.3 5.6 11.8 6.8 10.8 7.4C11.4 8.6 11.6 9.8 12.2 11.2L12.4 13L10 12L8.4 14.2L6.8 12.2z' +
        circle(7.9, 8.2, 0.95),
      'M5 6.8L1.8 8.6L4.8 10z',
      'M14 13C14 7.4 16.4 3.6 20.2 2.6C19.6 4 19.6 5 20 6C21.4 6.2 22.2 7 22.6 8.2C21 8.2 20.4 8.8 20.4 10C21.4 10.6 21.8 11.4 21.8 12.8C20 12.4 18.8 13.4 18.2 15z',
    ],
    fineLines: [`M9.8 18.4V${foot}H7.8M14 18.4V${foot}H12`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rooster', 'cock a doodle doo', 'cockerel', 'crowing', 'dawn', 'farm bird', 'poultry',
    'morning crow', 'barnyard', 'hen', 'wakes the farm', 'hen house', 'chicken coop', 'free range',
    'year of the rooster', 'weather vane', 'red comb', 'up at sunrise', 'male chicken',
    'wakes you up', 'morning alarm bird', 'red comb on head', 'kelloggs mascot', 'sunrise call',
    'french team emblem', 'farm morning', 'husband of hens', 'proud farm bird', 'portuguese symbol',
  ],
  tr: [
    'horoz', 'ötmek', 'sabah ötüşü', 'kümes hayvanı', 'ibikli', 'sabah erken', 'köy hayatı',
    'horoz yılı', 'erkek tavuk', 'şafak', 'kümes', 'üürü üüü', 'köy horozu', 'canlı tavuk',
    'horoz ötünce', 'denizli horozu', 'horoz şekeri', 'gezen tavuk', 'köy tavuğu',
    'sabahı haber veren', 'ibiği kırmızı', 'sabah öten', 'sabahları öten kuş',
    'güneş doğarken bağıran', 'tavukların kocası', 'çatıdaki rüzgar gülü', 'kümesin beyi',
    'denizli', 'köyde sabah', 'kahvaltı gevreği maskotu', 'horozlar', 'fransa milli takımı',
    'kabaran hayvan', 'kuyruğu gösterişli kümes',
  ],
};
