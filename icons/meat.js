import { circle } from '#draw';

export const about = {
  name: { en: 'Meat', tr: 'Et' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['steak', 'butcher', 'beef', 'red meat'],
    tr: ['biftek', 'kasap', 'kırmızı et', 'pirzola'],
  },
};

export function draw(p) {
  return {
    body: [
      'M5 5.4C8.6 2.2 14.4 2.4 18.2 5.4C22.2 8.6 22.8 13.8 19.8 15.8C17.2 17.5 15.2 16.4 12.8 18.4C10 20.8 6.6 21.8 4 19.4C1.2 16.8 1.6 8.4 5 5.4z',
    ],
    dots: [circle(8.6, 9.4, 2)],
    details: p.simple ? null : ['M6.8 16C9.6 16 10 13.2 13 12.8C15 12.6 16.6 12.4 17.4 10.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'red steak', 'lamb', 'mutton', 'veal', 'pork chop', 't bone', 'ribeye', 'sirloin', 'raw meat',
    'slab of meat', 'butchers', 'meat counter', 'grill meat', 'contains meat', 'not vegetarian',
    'minced meat', 'halal meat', 'cut of meat',
  ],
  tr: [
    'dana eti', 'kuzu eti', 'sığır eti', 'kıyma', 'kuşbaşı', 'antrikot', 'bonfile', 'kemikli et',
    'kemikli biftek', 'et dilimi', 'et ürünleri', 'et reyonu', 'şarküteri', 'steakhouse',
    'et yemekleri', 'ızgara et', 'mangallık et', 'kasaptan al', 'protein', 'et lokantası',
    'helal et', 'et içerir', 'et yemiyorum', 'vejetaryen değil', 'protein kaynağı', 'kurban eti',
    'köfte harcı',
  ],
};
