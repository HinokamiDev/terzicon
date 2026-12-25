import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Coffee machine', tr: 'Kahve makinesi' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home', 'food'],
  words: {
    en: ['espresso machine', 'coffee maker', 'capsule'],
    tr: ['espresso makinesi', 'filtre kahve makinesi', 'kapsül kahve'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 2],
          [21, 2],
          [21, 8.4],
          [8.8, 8.4, 0],
          [8.8, 22, 0],
          [2, 22],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    solid: [
      path(rect(12.4, 8, 4, 2.6, 0), p),
      path(
        [
          [11, 12.6, 0.3],
          [17.6, 12.6, 0.3],
          [17.6, 18.2],
          [11, 18.2],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    lines: [`M8 ${round(22 - half)}H${round(22 - capInset(p))}`],
    fineLines: ['M17 13.6H18.8A1.8 1.8 0 0 1 18.8 17.2H16.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'coffee brewer', 'coffee appliance', 'espresso maker', 'drip coffee machine',
    'filter coffee maker', 'automatic coffee machine', 'bean to cup', 'barista machine',
    'cappuccino maker', 'latte machine', 'pod machine', 'coffee vending machine',
    'brew coffee at home', 'make my morning coffee', 'office coffee machine',
    'machine with milk frother', 'push button coffee', 'coffee station', 'coffee gear',
    'turkish coffee maker', 'percolator',
  ],
  tr: [
    'kahve makinesi', 'kahve makinası', 'türk kahvesi makinesi', 'otomat kahve', 'kahve yapan alet',
    'kahve pişirme makinesi', 'sabah kahvemi yapsın', 'evde kahve yapmak', 'ofiste kahve',
    'barista makinesi', 'süt köpürtücülü makine', 'cappuccino makinesi', 'latte yapan',
    'tam otomatik kahve', 'bardağa kahve akıtan', 'düğmeye bas kahve', 'demleme makinesi',
    'kahve ekipmanları', 'mutfak cihazı kahve', 'küçük ev aleti kahve', 'kahve otomatı',
    'kahve köşesi', 'kahve istasyonu', 'ikram alanında makine', 'demlik makine', 'öğütüp demleyen',
  ],
};
