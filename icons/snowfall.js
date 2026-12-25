import { circle, cloud } from '#draw';

export const about = {
  name: { en: 'Snowfall', tr: 'Kar yağışı' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['snowy', 'snowing', 'winter weather'],
    tr: ['karlı hava', 'kar yağıyor', 'kışlık'],
  },
  aliases: { sfSymbols: ['cloud.snow'] },
};

export function draw() {
  return {
    body: [cloud(12, 8.4, 0.8)],
    solid: [
      [7.4, 17.6],
      [12, 17.6],
      [16.6, 17.6],
      [9.7, 21],
      [14.3, 21],
    ].map(([x, y]) => circle(x, y, 1.15)),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'is it going to snow', 'snow day', 'flakes falling', 'white outside', 'roads closed',
    'ski conditions', 'icy roads', 'first snow', 'winter storm', 'flurries', 'freezing outside',
    'snow report', 'snow', 'snowfall', 'snowy', 'cloud snow', 'blizzard', 'snow weather', 'winter',
    'forecast', 'snowing', 'cold weather', 'snow cloud', 'sleet', 'snow alert',
  ],
  tr: [
    'lapa lapa yağıyor', 'yollar kapandı', 'zincir tak', 'okullar tatil mi',
    'buluttan dökülen taneler', 'kayak havası', 'kış geldi', 'hava buz gibi', 'kar tatili',
    'buzlanma', 'kış lastiği tak', 'kara kış', 'dışarısı bembeyaz', 'yollar karlı mı', 'kar yağışı',
    'kar yağıyor', 'karlı hava', 'kar bulutu', 'hava durumu', 'tipi', 'kış', 'soğuk hava',
    'kar uyarısı', 'buluttan kar', 'sulu kar', 'yarın kar var mı', 'kar fırtınası', 'hava tahmini',
    'karlı',
  ],
};
