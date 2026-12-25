import { round } from '#draw';

export const about = {
  name: { en: 'Cylinder', tr: 'Silindir' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['cylindrical shape', 'round column', 'tube solid'],
    tr: ['silindirik cisim', 'silindir şekli', 'yuvarlak sütun'],
  },
};

export function draw(p) {
  const x = round(5 + p.weight / 2);
  return {
    // One deep ellipse and no levels: that is what tells it from a database.
    body: ['M5 6.4C5 3.8 8 2 12 2S19 3.8 19 6.4V17.6C19 20.2 16 22 12 22S5 20.2 5 17.6z'],
    details: [`M${x} 6.4C${x} 8.6 8.4 10.4 12 10.4S${24 - x} 8.6 ${24 - x} 6.4`],
    cutouts: ['M3 5.4C4.6 8.8 8 10.4 12 10.4S19.4 8.8 21 5.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cylinder shape', '3d cylinder', 'solid shape', 'round solid', 'geometric solid',
    'volume of a cylinder', 'can shape', 'tin shape', 'pipe shape', 'drum shape',
    'round base and straight sides', 'two circles and a side', 'extruded circle', 'geometry solid',
    'primitive shape', 'cylinder tool', 'shaped like a soda can', 'like a toilet roll',
    'circle top and bottom', 'rolling pin shape', 'log shape', 'pi r squared h', 'battery shaped',
    'round tower', '3d geometry', 'cylindric', 'math solids', 'database shape',
  ],
  tr: [
    'silindir çiz', 'üç boyutlu silindir', 'geometrik cisim', 'silindirin hacmi',
    'silindirin alanı', 'konserve kutusu şekli', 'boru şekli', 'varil şekli',
    'tabanı daire olan cisim', 'iki dairesi olan cisim', 'yuvarlak cisim', 'dik silindir',
    '3 boyutlu daire', 'teneke kutu şekli', 'geometri cisimleri', 'tabanı yuvarlak',
    'kola kutusu gibi', 'kola tenekesi biçimi', 'iki ucu yuvarlak', 'altı üstü daire', 'rulo gibi',
    'merdane', 'soba borusu', 'üstüvane', 'slindir', 'silindirik', 'pi r kare h', 'hacim hesabı',
    'sütun biçimi', 'su deposu şekli', 'pil şeklinde', 'yuvarlak kule',
  ],
};
