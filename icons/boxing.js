import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Boxing', tr: 'Boks' },
  topic: 'Games and culture',
  sectors: ['books', 'health'],
  words: {
    en: ['boxing glove', 'fight', 'punch', 'martial arts'],
    tr: ['boks eldiveni', 'dövüş sporu', 'yumruk'],
  },
};

export function draw(p) {
  return {
    body: [
      'M9.4 2H15A5.6 5.6 0 0 1 20.6 7.6V11.4C20.6 14 19 15 18.2 16.8H8.2C7 14.8 3.4 12.8 3.4 9.4C3.4 7.4 4.8 6.4 6.4 6.6C6.4 4 7.2 2 9.4 2z',
    ],
    solid: [path(rect(7.6, 18.2, 11, 3.8), evenRadius(p, 1))],
    details: ['M6.2 6.8C7.8 7.2 8.4 8.4 8.4 10.4H13.8'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'boxing glove', 'boxing', 'punch', 'fight', 'martial arts', 'combat sport', 'mma', 'kickboxing',
    'boxer', 'training', 'sparring', 'let off steam', 'learn to defend myself', 'big red mitt',
    'punching bag', 'knockout', 'uppercut', 'muay thai', 'boxing classes', 'heavyweight champion',
    'step in the ring', 'boxing club',
  ],
  tr: [
    'boks eldiveni', 'boks', 'eldiven', 'dövüş sporu', 'yumruk', 'kickboks', 'ringde', 'maç',
    'dövüş eğitimi', 'spor salonu', 'kırmızı eldiven', 'boksör', 'antrenman', 'savunma sporu',
    'gym', 'sinirimi atmak istiyorum', 'kendimi savunmak', 'kum torbası', 'kırmızı şişkin eldiven',
    'ringe çıkmak', 'boksör eldiveni', 'nakavt', 'nakaut', 'aparkat', 'kroşe', 'tay boksu',
    'boks kursu', 'raunt', 'rakibe meydan okuma', 'kavga',
  ],
};
