export const about = {
  name: { en: 'Banana', tr: 'Muz' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['tropical fruit', 'yellow fruit'],
    tr: ['tropikal meyve', 'sarı meyve', 'potasyum'],
  },
};

export function draw() {
  return {
    body: [
      'M4.6 3.6C5.2 2.2 7.8 2.2 8.2 4.2C9.2 9.4 12.8 13.4 19.8 14C21.8 14.2 22.6 16.2 21.2 17.6C17 21.8 9.8 21.8 6 17C2.8 12.8 3 7.6 4.6 3.6z',
    ],
    details: ['M6 5.6C6 11.4 10.4 16.8 18.4 17.2'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bananas', 'bunch of bananas', 'peel', 'banana peel', 'slip on a peel', 'curved yellow fruit',
    'monkey food', 'banana bread', 'banana milkshake', 'banana split', 'healthy snack',
    'pre workout snack', 'plantain', 'ripe banana', 'banana flavour', 'smoothie fruit',
    'peel and eat', 'energy snack', 'fresh fruit', 'potassium rich',
  ],
  tr: [
    'muzlar', 'muzlu', 'muzlu süt', 'sarı kavisli meyve', 'eğri sarı meyve', 'kabuğu soyulan meyve',
    'soyulup yenen', 'maymunun yediği', 'maymun yiyeceği', 'muz kabuğu', 'muz dilimi',
    'muz hevengi', 'yerli muz', 'anamur muzu', 'ithal muz', 'spor öncesi atıştırmalık',
    'enerji veren meyve', 'bebek maması meyvesi', 'muzlu ekmek', 'muzlu kek', 'manav ürünü',
    'taze meyve', 'meyve tabağı', 'meyveli yoğurt', 'olgun muz',
  ],
};
