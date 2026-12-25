import { ground } from '#draw';

export const about = {
  name: { en: 'Bowl', tr: 'Kâse' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'food'],
  words: {
    en: ['soup bowl', 'salad bowl', 'dish'],
    tr: ['kase', 'çorba kasesi', 'salata kasesi', 'çerezlik'],
  },
};

export function draw(p) {
  return {
    body: ['M2 8.4H22C22 14 19 17.4 15.6 18.8H8.4C5 17.4 2 14 2 8.4z'],
    lines: [ground(p, 7, 17)],
    details: p.simple ? null : ['M2.4 12H21.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bowl', 'cereal bowl', 'ramen bowl', 'rice bowl', 'mixing bowl', 'serving bowl', 'sauce bowl',
    'deep plate', 'round deep container', 'thing for soup', 'salad goes in what', 'bowl set',
    'breakfast bowl', 'noodle bowl', 'poke bowl', 'porcelain bowl', 'ceramic bowl', 'basin',
    'bowl of soup', 'soups and salads', 'bowls menu',
  ],
  tr: [
    'kâse', 'çanak', 'tas', 'çorbalık', 'yoğurt kasesi', 'cacık tası', 'sos kasesi', 'meze kasesi',
    'derin tabak', 'çukur kap', 'yuvarlak derin kap', 'yarım küre kap', 'çorba içeceğim kap',
    'içine çorba konan şey', 'salatayı neye koyayım', 'mısır gevreği kabı', 'ramen kasesi',
    'karıştırma kabı', 'hamur yoğurma kabı', 'mama kabı gibi çanak', 'bir kase daha',
    'kasede servis', 'çorbalar', 'salatalar', 'kase menüsü', 'seramik çanak', 'kahvaltılık kap',
  ],
};
