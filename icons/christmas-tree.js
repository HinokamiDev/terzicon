import { capInset, circle, evenRadius, path, round, star } from '#draw';

export const about = {
  name: { en: 'Christmas tree', tr: 'Yılbaşı ağacı' },
  topic: 'Games and culture',
  sectors: ['shopping', 'home'],
  words: {
    en: ['xmas tree', 'fir tree', 'holiday season'],
    tr: ['noel ağacı', 'süslü çam', 'yılbaşı'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 5, 0],
          [17.6, 12],
          [15.8, 12, 0],
          [21.4, 19.6],
          [2.6, 19.6],
          [8.2, 12, 0],
          [6.4, 12],
        ],
        evenRadius(p, 1),
      ),
    ],
    solid: [star(p, 12, 5.8, 3.9)],
    dots: p.simple
      ? [circle(12, 15, 1.5)]
      : [circle(12, 12.2, 1.1), circle(9.2, 16, 1.1), circle(14.8, 16, 1.1)],
    lines: [`M12 19V${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'christmas tree', 'xmas tree', 'christmas', 'holiday season', 'new year', 'decorated tree',
    'festive', 'xmas', 'holiday sale', 'december', 'fir tree', 'tree ornaments', 'star on top',
    'christmas eve', 'put up the tree', 'baubles', 'merry christmas', 'christmas market',
    'under the tree', 'where santa leaves presents', 'tree with a star', 'lights and balls on tree',
    'yuletide', 'tannenbaum', 'gifts go under it', 'holiday deals', 'secret santa', 'spruce',
    'decorate the living room', 'new years eve',
  ],
  tr: [
    'yılbaşı ağacı', 'noel ağacı', 'çam ağacı süsü', 'yılbaşı', 'yeni yıl', 'süslü ağaç',
    'yılbaşı kutlaması', 'yılbaşı indirimi', 'aralık ayı', 'ışıklı ağaç', 'yeni yıl süsü',
    'yıldızlı çam', 'yılbaşı alışverişi', 'noel', 'yılbaşı gecesi', 'ağacı süslemek',
    'yılbaşı hediyesi', 'mutlu yıllar', 'yılbaşı pazarı', 'salona kurulan süslü ağaç',
    'tepesinde yıldız olan ağaç', 'altına hediye konan', 'ışıl ışıl çam', 'top takılan ağaç',
    'krismıs', 'kristmıs', 'noel baba gelecek', 'çam süsü seti', 'yılbaşı sepeti',
    'yeni yıl kampanyası', '31 aralık', 'yılbaşı çekilişi', 'ışık zinciri', 'çam ağacı kiralama',
    'köknar',
  ],
};
