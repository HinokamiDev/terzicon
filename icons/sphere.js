import { circle, round } from '#draw';

export const about = {
  name: { en: 'Sphere', tr: 'Küre' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['ball shape', 'spherical shape', '3d circle', 'orb'],
    tr: ['küresel cisim', 'küre şekli', 'üç boyutlu daire', 'yuvar'],
  },
};

export function draw(p) {
  const x = round(2 + p.weight / 2);
  const front = p.simple ? 9.3 : 9;
  return {
    // The equator as an ellipse, thin where it runs behind, as in a geometry book. Meridians would
    // make it a globe.
    body: [circle(12, 12, 10)],
    details: [`M${x} 12C${x} 14 7 15.6 12 15.6S${24 - x} 14 ${24 - x} 12`],
    cutouts: ['M0 11C2.6 14 7 15.6 12 15.6S21.4 14 24 11'],
    dots: [
      `M3 12C3.6 9.4 7.4 8 12 8S20.4 9.4 21 12C19.6 10.2 16.2 ${front} 12 ${front}S4.4 10.2 3 12z`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    '3d sphere', 'geometric solid', 'volume of a sphere', 'surface of a sphere', 'equator line',
    'perfectly round', 'round solid', 'sphere tool', 'circle with an ellipse inside', 'hemisphere',
    '3d primitive', 'geometry lesson shape', 'solid ball', 'radius of a sphere', 'add a sphere',
    'round object', 'marble shape', 'planet shape', 'billiard ball shape', 'round 3d',
    'no corners solid', 'four thirds pi', 'circle with depth', 'geometry class ball',
    'bubble shape', 'globe outline',
  ],
  tr: [
    'kürenin hacmi', 'kürenin alanı', 'top şekli', 'top gibi yuvarlak', 'geometrik cisimler',
    'yarım küre', 'küre çiz', 'kürenin yarıçapı', 'her yanı yuvarlak', 'içinde elips olan daire',
    'üç boyutlu yuvarlak', 'bilye şekli', 'katı cisim', '3 boyutlu küre', 'küre ekle',
    'ekvator çizgisi', 'top gibi cisim', '3b şekil küre', 'bilardo topu biçimi', 'gezegen biçimi',
    'misket biçimi', 'portakal gibi yuvarlak', 'geometri dersi', 'ortasında çizgi olan yuvarlak',
    'dört bölü üç pi', 'pürüzsüz yuvarlak', 'cam küre biçimi', 'üç boyutlu', 'köşesiz cisim',
    'yarıçaplı cisim',
  ],
};
