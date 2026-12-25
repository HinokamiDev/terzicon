import { capInset, circle, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Bee', tr: 'Arı' },
  topic: 'Weather and nature',
  sectors: ['food', 'cosmetics'],
  words: {
    en: ['honeybee', 'bumblebee', 'beekeeping', 'pollinator'],
    tr: ['bal arısı', 'arıcılık', 'polen', 'yaban arısı'],
  },
};

/** Striped body with a sting, two wings above it. */
export function draw(p) {
  const from = round(9.8 + capInset(p));
  const to = round(21.6 - capInset(p));
  return {
    body: [
      'M2 15.6C2 12.2 5 10.2 9.8 10.2C15.2 10.2 18.8 12.2 22.4 15.8C18.8 19.4 15.2 21.4 9.8 21.4C5 21.4 2 19 2 15.6z',
      ellipse(3.5, 4.6, -24, 9.6, 6),
      ellipse(3.5, 4.6, 36, 16.8, 6.6),
    ],
    dots: [circle(6, 14.8, 1.2)],
    details: ['M10.4 11.2V20.4M14.8 11.8V20'],
    cutouts: [`M10.4 ${from}V${to}M14.8 ${from}V${to}`],
    lines: p.simple ? null : [`M4.6 12.2C4.6 10 3.8 8.8 ${round(2 + capInset(p))} 8.4`],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bee', 'honeybee', 'bumblebee', 'honey bee', 'beekeeping', 'beekeeper', 'pollen', 'pollination',
    'buzz', 'sting', 'bee sting allergy', 'hive', 'busy bee', 'save the bees', 'makes honey',
    'striped insect', 'wasp', 'got stung', 'goes from flower to flower', 'insect that stings',
    'queen bee', 'worker bee', 'hornet', 'yellow and black bug', 'apiary', 'local honey',
    'bee friendly', 'swarm',
  ],
  tr: [
    'arı', 'bal arısı', 'vızıldayan böcek', 'sarı siyah çizgili', 'bal yapan', 'arıcılık', 'polen',
    'tozlaşma', 'kovan', 'arı sokması', 'arı gibi çalışkan', 'vız vız', 'arı iğnesi', 'yaban arısı',
    'arı sütü', 'propolis', 'arıcı', 'arı alerjisi', 'beni arı soktu', 'çiçekten çiçeğe konan',
    'iğnesi olan böcek', 'kraliçe arı', 'işçi arı', 'erkek arı', 'eşek arısı', 'oğul vermek',
    'zenbur', 'çalışkan böcek', 'bal üreticisi', 'doğal bal satışı', 'yöresel ballar', 'arı maya',
    'çizgili uçan böcek',
  ],
};
