import { path, rect } from '#draw';

export const about = {
  name: { en: 'Square', tr: 'Kare' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['four equal sides', 'box shape', 'square outline'],
    tr: ['dört eşit kenar', 'kare şekli', 'kare çerçeve'],
  },
};

export function draw(p) {
  // Two fully round corners would turn a plain square into the letter D.
  const radius = p.corners ? p.radius * 0.6 : p.radius;
  return { body: [path(rect(3, 3, 18, 18), { ...p, radius })] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'square shape', 'empty square', 'hollow square', 'draw a square', 'square tool',
    'shape with four equal sides', 'four corners', 'right angles', 'quadrilateral',
    'basic shape square', 'square frame', 'one to one ratio', 'square crop', 'area of a square',
    'geometry square', 'equal width and height', 'square post', 'plain box', 'tile',
    'one by one format', 'square feet', 'instagram size', 'draw a box', 'sides all same',
    'chess board cell', 'blank box outline', 'square meter', 'four right corners', 'square table',
    'checker tile',
  ],
  tr: [
    'kare çiz', 'içi boş kare', 'boş kare', 'kare aracı', 'dört köşeli şekil', 'dört kenarı eşit',
    'dik açılı şekil', 'dörtgen', 'karenin alanı', 'karenin çevresi', 'bire bir oran',
    'eni boyu aynı', 'kare fotoğraf', 'kare biçiminde', 'geometri karesi', 'kare kutu',
    'temel şekil kare', 'murabba', 'dört köşe', 'dördül', 'dört tarafı bir', 'karo', 'fayans',
    'instagram boyutu', 'bir e bir', 'santimetrekare', 'metrekare hesabı', 'kutucuk çiz',
    'satranç hanesi', 'kenarlıklı boş kutu', 'kare masa', 'kare kesim', 'köşeleri dik',
    'çini karosu',
  ],
};
