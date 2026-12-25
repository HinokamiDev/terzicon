import { circle } from '#draw';

export const about = {
  name: { en: 'Circle', tr: 'Daire' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['round shape', 'ellipse tool', 'ring outline'],
    tr: ['çember', 'yuvarlak', 'yuvarlak şekil'],
  },
};

export function draw() {
  return { body: [circle(12, 12, 10)] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'circle shape', 'circle outline', 'empty circle', 'hollow circle', 'draw a circle',
    'perfect circle', 'round', 'round outline', 'ellipse', 'oval tool', 'radius and diameter',
    'circumference', 'geometry circle', 'no corners', 'basic shape circle', 'circle tool',
    'round frame', 'area of a circle', 'big o shape', 'shape with no edges', 'like a plate',
    'like a coin', 'wheel shape', 'drawn with a compass', 'make my photo round', 'circular',
    'zero shape', 'full loop line', 'disc outline', 'three sixty shape', 'mark the answer round',
  ],
  tr: [
    'daire şekli', 'çember çiz', 'içi boş daire', 'boş yuvarlak', 'daire çiz', 'yuvarlak çerçeve',
    'elips aracı', 'yarıçap', 'çap', 'dairenin alanı', 'çemberin çevresi', 'köşesiz şekil',
    'tam yuvarlak', 'halka gibi şekil', 'daire aracı', 'geometri dairesi', 'yusyuvarlak',
    'yuvarlak içine al', 'top gibi yuvarlak', 'ucu bucağı olmayan şekil', 'tabak gibi',
    'para şeklinde', 'tekerlek şekli', 'o harfi gibi', 'pergelle çizilen', 'sörkıl', 'serkıl',
    'değirmi', 'teker', 'yanlışı yuvarlağa almak', 'kapalı eğri', 'üç yüz altmış derece şekil',
    'profil resmi yuvarlak olsun', 'pi sayısı',
  ],
};
