import { circle } from '#draw';

export const about = {
  name: { en: 'Cherry', tr: 'Kiraz' },
  topic: 'Food and drink',
  sectors: ['cosmetics', 'food'],
  words: { en: ['cherries', 'sour cherry'], tr: ['vişne', 'iki kiraz', 'saplı meyve'] },
};

export function draw() {
  return {
    body: [circle(6.8, 17.2, 4.8), circle(17.2, 16, 4.8)],
    lines: ['M7 12.6C7.6 8 10 5 14 3', 'M16.8 11.4C16.6 8 15.8 5.4 14 3'],
    solid: ['M14 3.2C16.4 1.4 19.6 1.6 22 4C19.4 6.2 16.4 6 14 3.2z'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cherry', 'cherries', 'sour cherry', 'red fruit', 'cherry on top', 'pair of cherries',
    'summer fruit', 'stone fruit', 'cherry flavour', 'berry', 'cherry season', 'fresh cherries',
    'berries', 'cherry flavor', 'fresh fruit', 'orchard', 'on top', 'two red balls one stem',
    'fruit on slot machines', 'hang them on your ears', 'maraschino', 'bing', 'black forest cake',
    'spit out the pit', 'pie filling', 'sakura', 'june fruit', 'morello', 'cocktail garnish red',
  ],
  tr: [
    'kiraz', 'vişne', 'kirazlar', 'saplı iki meyve', 'kırmızı küçük meyve', 'kiraz mevsimi',
    'vişne suyu', 'kiraz çiçeği meyvesi', 'yaz meyvesi kiraz', 'çekirdekli meyve',
    'pasta üstü kiraz', 'manav kiraz', 'reçellik vişne', 'ikiz kiraz', 'iki kiraz', 'saplı meyve',
    'kırmızı meyve', 'yaz meyvesi', 'kiraz aroması', 'taze kiraz', 'meyve', 'kiraz bahçesi',
    'çekirdekli kırmızı', 'küpe gibi meyve', 'dalından ikişer sallanan', 'kulağa takılan meyve',
    'kırmızı iki top yeşil sap', 'napolyon', 'dalbastı', 'kokteylin üstüne konan', 'likör yapılan',
    'slot makinesindeki meyve', 'kiraz festivali', 'kiraz çekirdeği', 'sapından çay yapılan',
    'vişneli turta', 'haziran meyvesi',
  ],
};
