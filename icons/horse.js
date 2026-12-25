import { circle } from '#draw';

export const about = {
  name: { en: 'Horse', tr: 'At' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['pony', 'stallion', 'horse riding', 'equestrian'],
    tr: ['beygir', 'binicilik', 'at yarışı', 'tay'],
  },
};

/** Bridled head with the mane blown back; the chess piece has neither and stands on a foot. */
export function draw(p) {
  return {
    body: [
      'M10.8 1.8L12.6 4.4C16.6 5.6 18.4 10.6 18.4 22H9.4C9.4 19 11.8 17 11.6 13.6C10.6 14.6 9.6 14.9 8.6 15.2L6.8 17.4C5.8 18.4 4.2 18.4 3.2 17.4C2 16.2 1.8 14.8 2.6 13.4L6.2 6.6C7 5 8.4 4.2 10 4z',
    ],
    solid: [
      'M11.4 3.4C15.2 2.6 18.8 4 20 7.2C19.4 7 18.8 7 18.2 7.2C20.6 8.4 22 10.6 22 13.4C21.4 12.8 20.8 12.6 20 12.6C21.6 14.4 22.4 16.8 22 19.8C20.4 18.2 18.4 17.6 16.6 17.8C17 12.4 15.4 7.4 11.6 6z',
    ],
    dots: [circle(8.8, 8.8, 1.2)],
    details: p.simple ? null : ['M3.6 10.4L10 14.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'horse', 'pony', 'stallion', 'mare', 'horse racing', 'race horse', 'equestrian', 'horse riding',
    'riding lessons', 'galloping', 'horseback', 'stable', 'equine', 'foal', 'mane', 'bridle',
    'saddle up', 'horse ranch', 'learn to ride', 'animal that neighs', 'cowboy rides it', 'steed',
    'thoroughbred', 'horse and carriage', 'riding school', 'riding club', 'bet on races',
    'giddy up', 'dressage',
  ],
  tr: [
    'at', 'beygir', 'yarış atı', 'at yarışı', 'binicilik', 'koşan at', 'tay', 'kısrak', 'aygır',
    'at çiftliği', 'ata binmek', 'süvari', 'at binme dersi', 'dörtnala', 'yele', 'midilli',
    'hipodrom', 'at nalı', 'haralar', 'ata binmeyi öğrenmek', 'çocuğuma at bindirmek',
    'sırtına eyer vurulan', 'kişneyen hayvan', 'kovboyun bindiği', 'küheylan', 'kır at', 'doru',
    'rahvan', 'arap atı', 'ganyan', 'at arabası', 'ahır', 'seyis', 'manej', 'binicilik kulübü',
  ],
};
