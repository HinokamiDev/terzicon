import { circle } from '#draw';

export const about = {
  name: { en: 'Desert', tr: 'Çöl' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: {
    en: ['dunes', 'sand', 'arid land', 'Sahara'],
    tr: ['kum tepeleri', 'kumul', 'sahra', 'kurak arazi'],
  },
};

/** Two dunes with a sharp crest, the sun and a cactus. */
export function draw() {
  return {
    body: ['M2 22V17.6C6 17.4 9.4 15 12.4 12.6C14.6 15.4 18 17.2 22 17.6V22z'],
    details: ['M12.4 13.4C11 15.4 14.4 17.4 12 21.4'],
    cutouts: ['M13.6 11.6C10.2 15.4 14.6 17.4 11.4 24'],
    solid: [circle(18.4, 6, 2.8)],
    lines: ['M6.4 16.6V4M3 7V8A2 2 0 0 0 5 10H6.4M9.8 5.4V6A2 2 0 0 1 7.8 8H6.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'desert', 'sand dunes', 'dunes', 'sahara', 'arid', 'dry land', 'hot climate', 'desert safari',
    'oasis', 'wilderness', 'drought', 'barren', 'sand sea', 'desert tour', 'cactus and sun',
    'dry climate', 'endless sand', 'no water anywhere', 'hot and sandy', 'cactus land', 'gobi',
    'mirage', 'dubai trip', 'bedouin camp', 'dune buggy', 'nevada',
  ],
  tr: [
    'çöl', 'kum tepeleri', 'kaktüs manzarası', 'sahra', 'sıcak iklim', 'kurak', 'kavurucu güneş',
    'çöl safarisi', 'vaha', 'susuzluk', 'ıssız yer', 'kumluk', 'çöl turu', 'kum fırtınası',
    'çorak arazi', 'deve turu', 'kumul', 'kum ve güneş', 'hiç su olmayan yer', 'kaktüs ve kum',
    'mısır çölü', 'dubai turu', 'kumda yürümek', 'sıcak kurak yer', 'uçsuz bucaksız kum', 'gobi',
    'bedevi', 'atv safari', 'yağmur yağmayan yer', 'serap görmek', 'kum tepesi',
  ],
};
