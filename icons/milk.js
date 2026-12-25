import { drop, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Milk', tr: 'Süt' },
  topic: 'Food and drink',
  sectors: ['baby', 'food'],
  words: {
    en: ['milk carton', 'dairy', 'lactose free'],
    tr: ['süt kutusu', 'laktozsuz', 'süt ürünü', 'günlük süt'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8, 5, 0.2],
          [16, 5, 0.2],
          [19.4, 10.4, 0.4],
          [19.4, 22],
          [4.6, 22],
          [4.6, 10.4, 0.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    solid: [path(rect(7.4, 2, 9.2, 3), evenRadius(p, 0.6))],
    details: ['M4.8 10.6H19.2'],
    dots: [drop(12, 13.2, 1.05)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'carton of milk', 'contains dairy', 'milk allergen', 'oat milk', 'almond milk', 'plant milk',
    'whole milk', 'skimmed', 'fresh milk', 'milkman', 'dairy aisle', 'white drink box', 'add milk',
    'out of milk', 'calcium', 'pasteurised', 'cow milk', 'gable top carton', 'farm dairy',
    'milk bottle', 'splash of milk',
  ],
  tr: [
    'inek sütü', 'süt şişesi', 'karton süt', 'kahveye süt', 'süt içerir', 'alerjen süt',
    'bitkisel süt', 'yulaf sütü', 'badem sütü', 'pastörize', 'uht süt', 'tam yağlı', 'yarım yağlı',
    'kalsiyum', 'kahvaltılık içecek', 'süt ve süt ürünleri', 'sütçü', 'taze süt',
    'beyaz içecek kutusu', 'üçgen kapaklı karton', 'çiftlik ürünü', 'süt al', 'süt bitmiş',
    'bebeğe süt', 'süt reyonu', 'süt sipariş',
  ],
};
