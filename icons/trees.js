import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Trees', tr: 'Ağaçlar' },
  topic: 'Weather and nature',
  sectors: ['travel', 'home'],
  words: {
    en: ['forest', 'woods', 'woodland', 'national park'],
    tr: ['orman', 'koru', 'milli park', 'ağaçlık'],
  },
};

export function draw(p) {
  const foot = round(22 - capInset(p));
  return {
    body: [
      path(
        [
          [7.4, 1.2, 0.8],
          [12.8, 16.8],
          [2, 16.8],
        ],
        evenRadius(p, 1.2),
      ),
      circle(17.1, 10.4, 4.9),
    ],
    lines: [`M7.4 16V${foot}M17.1 ${p.simple || p.weight > 2.1 ? 14.4 : 11.6}V${foot}`],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'trees', 'forest', 'woods', 'green space', 'picnic area', 'woodland', 'plant trees',
    'national park', 'pine tree', 'walk in the woods', 'nature reserve', 'fresh air',
    'camping area', 'tree planting', 'wooded area', 'get out of the city', 'somewhere with shade',
    'a couple of pines together', 'plant a tree with us', 'reforestation', 'carbon offset',
    'timber', 'grove', 'cabin getaway', 'landscaping service', 'arboretum', 'hiking in nature',
  ],
  tr: [
    'ağaçlar', 'orman', 'koru', 'piknik yeri', 'ağaçlık', 'doğa yürüyüşü', 'çam ormanı',
    'mesire alanı', 'ağaç dikmek', 'temiz hava', 'milli park', 'çam ağacı', 'ormanda yürüyüş',
    'fidan bağışı', 'orman yangını', 'ağaçlandırma', 'şehirden kaçmak istiyorum',
    'mangal yapılacak yer', 'yan yana duran çamlar', 'gölgelik yer', 'kafa dinlemek doğada',
    'oksijen deposu', 'ormanlık', 'fidanlık', 'bir fidan dik', 'bungalov tatili',
    'karbon dengeleme', 'peyzaj hizmeti', 'doğa parkı', 'kereste',
  ],
};
