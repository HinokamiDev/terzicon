export const about = {
  name: { en: 'Cone', tr: 'Koni' },
  topic: 'School and science',
  sectors: ['education', 'software'],
  words: {
    en: ['cone shape', '3d cone', 'conical shape', 'circular cone'],
    tr: ['külah şekli', 'konik cisim', 'huni şekli', 'dik koni'],
  },
};

export function draw() {
  return {
    // Point up and the far edge of the base visible, as in a geometry book.
    body: ['M10.9 2.7A1.3 1.3 0 0 1 13.1 2.7L20.9 16.2C22.4 19 18.4 22 12 22S1.6 19 3.1 16.2z'],
    details: ['M4.2 17.8C4.8 15.4 8.2 14 12 14S19.2 15.4 19.8 17.8'],
    cutouts: ['M2 20.4C2.6 16 7.4 14 12 14S21.4 16 22 20.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'geometric cone', 'volume of a cone', 'pointed solid', 'round base and a point',
    'triangle with a round bottom', 'cone tool', 'geometry solids', '3d primitive shape',
    'party hat shape', 'surface area of a cone', 'right circular cone', 'height of a cone',
    'add a cone', 'tapered shape', 'tip and base', 'witch hat shape', 'ice cream cone shape',
    'traffic cone shape', 'pyramid with round base', 'ellipse base pointed top', 'funnel shape',
    'geometry class solid', 'one vertex solid', 'rolled paper shape', '3d modeling cone',
  ],
  tr: [
    'koninin hacmi', 'koninin alanı', 'tepesi sivri cisim', 'tabanı daire tepesi sivri',
    'geometrik cisim koni', 'altı yuvarlak üçgen', 'koni çiz', 'üç boyutlu koni',
    'parti şapkası şekli', 'kesik koni', 'sivri uçlu cisim', 'koninin yüksekliği', 'ana doğru',
    'yanal alan', 'koni ekle', 'konik', 'ters dondurma külahı biçimi',
    'piramit gibi yuvarlak tabanlı', 'üstü sivri altı elips', 'cadı şapkası biçimi',
    'geometri dersi cismi', 'kağıttan külah', '3b şekil koni', 'trafik dubası biçimi',
    'çadır biçimi cisim', 'tepe noktası olan cisim', 'dairesel tabanlı', 'tek köşeli cisim',
    'huni biçiminde', 'konik şekil',
  ],
};
