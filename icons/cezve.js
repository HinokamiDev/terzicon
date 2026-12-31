import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Cezve', tr: 'Cezve' },
  topic: 'Furniture and tableware',
  sectors: ['home', 'food'],
  words: {
    en: ['turkish coffee pot', 'ibrik', 'coffee pot', 'briki'],
    tr: ['türk kahvesi', 'kahve cezvesi', 'bakır cezve', 'közde kahve'],
  },
};

/** Waist under the rim, spout on one side, long handle rising on the other. */
export function draw(p) {
  return {
    body: [
      'M2 9H13C12.4 10.2 12.2 11 12.3 11.8C12.7 14 14.4 15.8 14.4 18.6C14.4 20.8 13 22 11 22H6C4 22 2.6 20.8 2.6 18.6C2.6 15.8 4.4 14 4.8 11.8C5 10.6 4 9.8 2 9z',
    ],
    lines: [`M13 11.2L${round(22.2 - capInset(p) * 0.8)} ${round(2.8 + capInset(p) * 0.8)}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turkish coffee', 'greek coffee', 'arabic coffee', 'copper coffee pot',
    'long handle coffee pot', 'brew turkish coffee', 'coffee on the stove', 'small pot with handle',
    'coffee with foam', 'coffee on sand', 'coffee fortune', 'ottoman coffee', 'stovetop coffee',
    'coffee boiler', 'milk warmer', 'traditional coffee', 'long handled small pot',
    'brew coffee on stove', 'copper coffee maker', 'foamy coffee', 'rakwa', 'boil ground coffee',
    'coffee reading',
  ],
  tr: [
    'türk kahvesi yapmak', 'kahve pişirmek', 'kahve yapmak', 'köpüklü kahve', 'orta şekerli',
    'sade kahve', 'kumda kahve', 'kız isteme kahvesi', 'kahve falı', 'uzun saplı kahve kabı',
    'çelik cezve', 'ocakta kahve', 'kahve köpüğü', 'menengiç kahvesi', 'dibek kahvesi',
    'süt ısıtma kabı', 'kahve takımı', 'kırk yıl hatırı', 'uzun saplı küçük kap',
    'kahve pişirilen kap', 'kahve yapmak için', 'orta şekerli kahve', 'kulplu bakır kap',
    'kahvehane', 'fincana kahve dökmek', 'kahve ocağı', 'fincan ve kahve', 'kahve taşmasın',
    'saplı kahve kabı', 'kahve kaynatmak', 'telveli kahve',
  ],
};
