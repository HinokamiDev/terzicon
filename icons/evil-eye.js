import { circle, round } from '#draw';

export const about = {
  name: { en: 'Evil eye', tr: 'Nazar boncuğu' },
  topic: 'Games and culture',
  sectors: ['fashion', 'travel', 'home'],
  words: {
    en: ['nazar', 'evil eye bead', 'nazar amulet', 'blue eye bead'],
    tr: ['nazarlık', 'cam nazar', 'göz boncuğu', 'mavi boncuk'],
  },
};

/** A circle wound the other way round, so that it cuts a hole. */
const hole = (x, y, r) =>
  `M${round(x - r)} ${y}A${r} ${r} 0 0 1 ${round(x + r)} ${y}A${r} ${r} 0 0 1 ${round(x - r)} ${y}z`;

/** Flat glass bead: the eye sits low and leaves room for the cord hole above it. */
export function draw(p) {
  const bead = (eye, iris) => [
    circle(12, 12, 9.8) + hole(12, 13.6, eye) + hole(12, 4.8, p.simple ? 1.3 : 1.15),
    circle(12, 13.6, iris) + hole(13.3, 12.3, p.simple ? 1.25 : 1.15),
  ];
  return { solid: bead(6.2, 3.4), selected: { solid: bead(5.2, 3.2) } };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'protection charm', 'good luck charm', 'turkish amulet', 'ward off bad luck', 'blue glass bead',
    'talisman', 'turkish souvenir', 'greek mati', 'against jealousy', 'touch wood',
    'blue eye charm', 'protect from envy', 'istanbul gift', 'lucky bead', 'new baby gift',
    'blue glass circle', 'concentric blue circles', 'good luck amulet', 'bad vibes protection',
    'jealous look', 'round blue eye', 'white and blue circles', 'keeps evil away',
    'eye shaped glass',
  ],
  tr: [
    'nazar değmesin', 'maşallah', 'kem göz', 'göz değdi', 'uğur boncuğu', 'kötü gözlerden korusun',
    'tılsım', 'muska', 'kapı süsü nazarlık', 'hediyelik eşya', 'bebek nazarlığı', 'cam boncuk',
    'kıskananlar çatlasın', 'araba nazarlığı', 'nazar çıktı', 'mavi göz', 'iç içe mavi halkalar',
    'kötü gözden koruyan', 'göz değmesin', 'kapıya asılan mavi', 'bebeğe takılan boncuk',
    'hediyelik eşya mavi', 'kapadokya hediyelik', 'göz şeklinde cam', 'turist hatırası',
    'kolye ucu mavi göz',
  ],
};
