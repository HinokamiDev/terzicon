import { path, rect } from '#draw';

export const about = {
  name: { en: 'Rectangle', tr: 'Dikdörtgen' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['oblong', 'rectangular shape', 'rectangle tool'],
    tr: ['dikdörtgen şekli', 'dikdörtgen aracı', 'yatay kutu'],
  },
};

export function draw(p) {
  // Two fully round corners would turn a plain rectangle into the letter D.
  const radius = p.corners ? p.radius * 0.6 : p.radius;
  return { body: [path(rect(2, 5, 20, 14), { ...p, radius })] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rectangle outline', 'empty rectangle', 'draw a rectangle', 'long box', 'wide box',
    'shape with two long sides', 'landscape shape', 'horizontal frame', 'rectangular frame',
    'four right angles', 'basic shape rectangle', 'geometry rectangle', 'area of a rectangle',
    'length and width', 'wider than tall', 'wide rectangle', 'landscape ratio', 'add a box',
    'stretched square', 'shape like a door', 'brick shape', 'four sided shape', 'quadrilateral',
    'rect', 'football field shape', 'flag shape', 'business card shape', 'length times width',
    'screen shape', 'squashed square',
  ],
  tr: [
    'dikdörtgen çiz', 'içi boş dikdörtgen', 'dikdörtgen çerçeve', 'yatay dikdörtgen', 'uzun kutu',
    'iki kenarı uzun şekil', 'karşılıklı kenarları eşit', 'dikdörtgenin alanı',
    'dikdörtgenin çevresi', 'geniş kutu', 'yatay çerçeve', 'eni boyundan uzun', 'en ve boy',
    'kısa kenar uzun kenar', 'geometri dikdörtgeni', 'temel şekil dikdörtgen', 'enine kutu',
    'kutu ekle', 'kapı gibi yan yatmış', 'kitap gibi şekil', 'tuğla şekli', 'uzamış kare',
    'basık kare', 'banknot biçimi', 'mustatil', 'dörtgen', 'diktörtgen', 'dikdörtken',
    'futbol sahası şekli', 'a çarpı b', 'dört köşeli çerçeve', 'yatık çerçeve',
    'ziyaret kartı ölçüsü', 'karenin uzunu',
  ],
};
