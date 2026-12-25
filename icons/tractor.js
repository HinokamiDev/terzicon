import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Tractor', tr: 'Traktör' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['farm vehicle', 'farming', 'agriculture', 'farmer'],
    tr: ['tarım aracı', 'çiftçi', 'çiftlik', 'tarım'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [12.4, 2],
          [13.8, 8.2, 0],
          [22, 8.2],
          [22, 17, 0],
          [4, 17, 0],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    lines: [
      circle(8.2, 15.8, round(6.2 - p.weight / 2)),
      circle(18.8, 18.8, round(3.2 - p.weight / 2)),
      `M18.2 8.4V${round(3.6 + capInset(p))}`,
    ],
    solid: [circle(8.2, 15.8, 1.5)],
    // The last part clears the corner between the two wheels.
    gap: [circle(8.2, 15.8, 7.4), circle(18.8, 18.8, 4.4), 'M12 14.4V18H19V14.4z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'plow', 'harvest', 'farm machinery', 'field work', 'countryside', 'rural', 'farm equipment',
    'big back wheels', 'plow a field', 'crops', 'sowing', 'farmland', 'tractor parts',
    'from the farm', 'agricultural loan', 'heavy vehicle', 'local farmers', 'who plows the land',
    'slow vehicle on the road', 'farmers ride', 'hay bale', 'john deere', 'agri', 'till the soil',
    'agritech', 'barn', 'seed drill', 'buy farm equipment',
  ],
  tr: [
    'çiftlik aracı', 'tarla sürmek', 'hasat', 'ziraat', 'köy', 'büyük arka tekerlek',
    'tarım makineleri', 'ekim dikim', 'tarım kredisi', 'pulluk', 'tarla', 'çift sürmek',
    'köyden gelen', 'üreticiden', 'iş makinesi', 'traktör yedek parça', 'römork',
    'ikinci el traktör', 'harman', 'kırsal', 'tarlayı kim sürecek', 'köydeki iş arabası',
    'arkası büyük önü küçük tekerlek', 'motor çekmek', 'çiftçi kredisi', 'biçerdöver', 'saban',
    'pancar motoru', 'mazot desteği', 'tarım aletleri', 'ahırdaki araç', 'saman balyası',
    'köy yolu', 'gübreleme', 'zirai ilaçlama',
  ],
};
