import { circle } from '#draw';

export const about = {
  name: { en: 'Duck', tr: 'Ördek' },
  topic: 'Weather and nature',
  sectors: ['baby', 'food'],
  words: {
    en: ['duckling', 'rubber duck', 'waterfowl', 'poultry'],
    tr: ['ördek yavrusu', 'banyo ördeği', 'su kuşu'],
  },
};

/** Flat bill, upright neck and a tail that turns up. */
export function draw(p) {
  return {
    body: [
      'M4.8 7.2C4.8 4.2 7 2.2 9.8 2.2C12.6 2.2 14.6 4.2 14.6 7C14.6 8.6 14 9.4 14 10.4C14 11.4 14.8 11.9 16 11.7C18.4 11.3 20.6 10.2 22 8.4C22.4 16.2 19.4 21.6 12.6 21.6C7 21.6 3.4 19.2 3.4 15.4C3.4 12.2 6.2 11.6 6.2 10.2C6.2 9.2 4.8 8.8 4.8 7.2z',
    ],
    solid: ['M5.6 5.2C4.4 6.4 3 6.8 1.6 6.8C1.6 8.8 3.4 10 6.4 9.4z'],
    dots: [circle(9.6, 6.6, 1.25)],
    details: p.simple ? null : ['M9.2 14.6C9.8 18.6 17 18.8 19 11.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'duck', 'duckling', 'waterfowl', 'quack', 'mallard', 'pond bird', 'poultry', 'rubber duck',
    'bath duck', 'farm bird', 'duck meat', 'webbed feet', 'feed the ducks', 'bath time toy',
    'ugly duckling', 'swims on the lake', 'quack quack', 'flat beak', 'waddles',
    'walks funny and swims', 'yellow thing in the bathtub', 'drake', 'peking style',
    'throw bread at the park', 'like a goose but smaller', 'duck pond', 'down feathers',
  ],
  tr: [
    'ördek', 'su kuşu', 'vak vak', 'perdeli ayak', 'gölde yüzen kuş', 'yavru ördek',
    'ördek yavrusu', 'yaban ördeği', 'kümes hayvanı', 'gagalı hayvan', 'plastik ördek',
    'banyo ördeği', 'sarı ördek', 'çirkin ördek yavrusu', 'ördek eti', 'göl kenarı',
    'ördekleri beslemek', 'vakvak', 'bıdı bıdı yürüyen', 'suda yüzen vakvak', 'yassı gagalı',
    'paytak yürüyen', 'yeşilbaş', 'ördek gagası', 'küvette yüzen oyuncak', 'ördek dolması',
    'pekin usulü', 'bebek banyosu oyuncağı', 'göldeki yeşil başlı', 'parkta ekmek atılan',
    'avcılık sezonu',
  ],
};
