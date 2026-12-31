import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Hut', tr: 'Kulübe' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['cabin', 'shack', 'shelter', 'thatched house'],
    tr: ['baraka', 'sazdan ev', 'barınak', 'bungalov'],
  },
};

/** A deep cap of straw with a ragged edge, tied at the top, over a low round wall. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 12.7, 0],
          [19, 12.7, 0],
          [19, 22, 0.4],
          [5, 22, 0.4],
        ],
        evenRadius(p, 1.2),
      ),
      'M10.4 4.4H13.6C18 6.4 21 10.6 22 15.6L19.4 14.8L17 16.4L14.4 14.8L12 16.4L9.6 14.8L7 16.4L4.6 14.8L2 15.6C3 10.6 6 6.4 10.4 4.4z',
    ],
    details: p.simple ? null : ['M12 8V10.4M8.7 8.9L7.5 10.9M15.3 8.9L16.5 10.9'],
    dots: ['M9.8 22V18.4H14.2V22z'],
    solid: [path(rect(10.4, 1.8, 3.2, 3.4), evenRadius(p, 0.6))],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hut', 'shack', 'cabin', 'shelter', 'roundhouse', 'bungalow', 'thatched house', 'thatched roof',
    'straw hut', 'beach hut', 'small house', 'village home', 'lodge', 'dwelling', 'safari lodge',
    'mud hut', 'tribal house', 'house made of straw', 'grass roof', 'african village house',
    'one room house', 'small jungle house', 'tiki', 'primitive home', 'mountain refuge',
    'camp cabin', 'hay house',
  ],
  tr: [
    'kulübe', 'baraka', 'çoban kulübesi', 'sazdan ev', 'saz damlı ev', 'toprak ev', 'kerpiç ev',
    'sığınak', 'köy evi', 'ilkel barınak', 'bungalov', 'barınma', 'küçük ev', 'hasır çatılı ev',
    'ahşap kulübe', 'bağ evi', 'orman kulübesi', 'samandan yapılmış ev', 'çatısı ottan',
    'afrika köyü evi', 'çoban evi', 'yayla evi', 'ormandaki küçük ev', 'tek odalı ev',
    'doğada konaklama', 'plaj kulübesi', 'derme çatma ev', 'yuvarlak saman ev',
    'üç küçük domuzun evi', 'tatil köyü bungalovu', 'kamp evi',
  ],
};
