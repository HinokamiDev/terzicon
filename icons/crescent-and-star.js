import { evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Crescent and star', tr: 'Ay yıldız' },
  topic: 'Games and culture',
  sectors: ['travel', 'education'],
  words: {
    en: ['star and crescent', 'moon and star', 'crescent with a star', 'islamic symbol'],
    tr: ['ay ve yıldız', 'hilal ve yıldız', 'yıldızlı hilal', 'bayraktaki ay yıldız'],
  },
};

export function draw(p) {
  // The star points at the crescent and stands in its opening, the way both lie on the flag.
  const size = 4.5;
  const star = Array.from({ length: 10 }, (_, i) => {
    const angle = Math.PI + (i * Math.PI) / 5;
    const r = i % 2 ? size * 0.4 : size;
    return [round(17.9 + r * Math.cos(angle)), round(12 + r * Math.sin(angle)), i % 2 ? 0 : 1];
  });
  return {
    solid: [
      'M15.9 5.22A8.6 8.6 0 1 0 15.9 18.78L15.56 18.66A7 7 0 1 1 15.56 5.34z',
      path(star, evenRadius(p, 0.25)),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'symbol on the turkish flag', 'turkey symbol', 'ottoman symbol', 'islam symbol',
    'national symbol', 'ramadan', 'eid', 'republic day', 'national team badge',
    'crescent moon and star', 'flag emblem', 'halal food', 'star next to a moon',
    'religious holiday', 'muslim symbol', 'turkish flag symbol', 'half moon with star',
    'turkey flag', 'muslim faith', 'pakistan flag', 'tunisia flag', 'mosque symbol', 'halal sign',
    'islamic calendar', 'turkish national day',
  ],
  tr: [
    'ay yıldızlı', 'ay yıldızlı bayrak', 'milli takım arması', 'bayrağımız', 'milli bayram',
    'cumhuriyet bayramı', '29 ekim', '23 nisan', '19 mayıs', '30 ağustos', 'ramazan',
    'ramazan bayramı', 'kandil', 'milli maç', 'al bayrak', 'şanlı bayrak', 'hilalin yanında yıldız',
    'osmanlı simgesi', 'türk bayrağındaki işaret', 'türkiye bayrağı işareti',
    'hilalin içinde yıldız', 'kırmızı bayrak sembolü', 'müslümanlık işareti', 'türkiye',
    'azerbaycan bayrağı', 'pakistan bayrağı', 'tunus bayrağı', 'helal işareti',
    'cami kubbesindeki alem', 'yarım ay ve yıldız', 'kurban bayramı', 'çanakkale zaferi',
  ],
};
