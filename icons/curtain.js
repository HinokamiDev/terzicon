import { capInset, evenRadius, mirrorPath, path, round } from '#draw';

export const about = {
  name: { en: 'Curtain', tr: 'Perde' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['drapes', 'blinds', 'window curtain'],
    tr: ['tül', 'fon perde', 'stor', 'güneşlik'],
  },
  aliases: { sfSymbols: ['curtains.closed'] },
};

export function draw(p) {
  const k = path(
    [
      [3.2, 3.6, 0],
      [11, 3.6, 0],
      [9.8, 11, 3],
      [6.6, 14.8, 1],
      [8.8, 22],
      [3.2, 22],
    ],
    evenRadius(p, 1),
  );
  return {
    lines: [`M${round(2 + capInset(p))} ${round(2 + p.weight / 2)}H${round(22 - capInset(p))}`],
    body: [k, mirrorPath(k)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'curtains', 'window blinds', 'roller blind', 'venetian blinds', 'blackout curtains',
    'sheer curtains', 'net curtains', 'window covering', 'window treatment',
    'fabric hanging at the window', 'block the sunlight', 'privacy from neighbours', 'curtain rod',
    'curtain track', 'shades', 'close the curtains', 'drapery', 'made to measure curtains',
    'shutters fabric',
  ],
  tr: [
    'perdeler', 'perde modelleri', 'tül perde', 'stor perde', 'zebra perde', 'jaluzi',
    'karartma perdesi', 'güneş perdesi', 'dikey perde', 'mutfak perdesi', 'cam örtüsü',
    'pencereye asılan kumaş', 'içerisi görünmesin', 'güneş girmesin', 'komşu görmesin',
    'iki yana açılan kumaş', 'korniş', 'rustik', 'perde diktirme', 'perde ölçüsü', 'perdeyi kapat',
    'pencere süsü', 'sahne perdesi gibi kumaş', 'ev tekstili perde', 'ışık engelleme',
  ],
};
