import { capInset, path, round } from '#draw';

export const about = {
  name: { en: 'Farmer', tr: 'Çiftçi' },
  topic: 'Vans and cargo',
  sectors: ['food', 'logistics'],
  words: {
    en: ['grower', 'rancher', 'agricultural worker'],
    tr: ['üretici', 'rençper', 'tarım işçisi'],
  },
};

/** Straw hat and a pitchfork. */
export function draw(p) {
  const c = capInset(p);
  const top = round(2 + c * 0.65);
  return {
    body: [
      path(
        [
          [2, 22, 0.5],
          [2, 15.2, { radius: 4.6 }],
          [15.4, 15.2, { radius: 4.6 }],
          [15.4, 22, 0.5],
        ],
        p,
      ),
    ],
    lines: ['M5.2 9.4A3.6 3.6 0 0 0 12.2 9.4', `M19.4 8.8V${round(22 - c)}`],
    fineLines: [`M16.8 ${top}V6.2A2.6 2.6 0 0 0 22 6.2V${top}M19.4 ${top}V9`],
    solid: [
      p.simple
        ? 'M4.8 7.4V6.4C4.8 3.6 6 2 8.7 2S12.6 3.6 12.6 6.4V7.4z'
        : 'M4.9 5.6C5.1 3.4 6.3 2 8.7 2S12.3 3.4 12.5 5.6z',
      'M4.8 6.8H12.6C13.8 7.1 14.8 7.6 15.2 8.4C15.5 9.2 15 9.8 14.2 9.6C12.6 9.3 10.8 9.2 8.7 9.2S4.8 9.3 3.2 9.6C2.4 9.8 1.9 9.2 2.2 8.4C2.6 7.6 3.6 7.1 4.8 6.8z',
    ],
  };
}

export const options = { maxWeight: 1.8 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'farmer', 'grower', 'rancher', 'gardener', 'agriculture', 'farm worker', 'farming', 'straw hat',
    'pitchfork', 'local producer', 'farm to table', 'harvester', 'from the farm', 'meet the grower',
    'field worker', 'farmers market', 'person in straw hat', 'works the land', 'grows crops',
    'harvest worker', 'farm owner', 'from farm to table', 'plows the field', 'old macdonald',
  ],
  tr: [
    'çiftçi', 'rençper', 'köylü', 'üretici', 'yetiştirici', 'tarım işçisi', 'bahçıvan',
    'hasır şapkalı', 'yerli üretici', 'tarlada çalışan', 'ekip biçen', 'çiftlikten sofraya',
    'tarladan sofraya', 'ziraat', 'yaba', 'çiftçi destekleri', 'köy ürünleri', 'hasır şapkalı adam',
    'tarla süren', 'ekin eken', 'hasat yapan', 'traktör süren', 'tarımla uğraşan', 'çiftlik sahibi',
    'üreticiden tüketiciye', 'yerel üretici', 'buğday yetiştiren', 'toprağı işleyen',
    'hasır şapka takan', 'pazara ürün getiren',
  ],
};
