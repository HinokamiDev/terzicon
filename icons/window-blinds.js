import { circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Window blinds', tr: 'Jaluzi' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['blinds', 'venetian blinds', 'shades', 'slats'],
    tr: ['perde', 'stor', 'güneşlik', 'panjur'],
  },
};

export function draw(p) {
  const w = p.weight;
  const thick = round(Math.max(1.5, w * 1.05));
  const lean = round(thick * 0.6);
  // Tilted slats; straight ones look like a list.
  const slat = (y) =>
    path(
      [
        [2 + lean, y],
        [16.8, y],
        [16.8 - lean, y + thick],
        [2, y + thick],
      ],
      evenRadius(p, 0.3),
    );
  const last = 22 - thick;
  return {
    solid: [
      path(rect(2, 2, 20, round(w * 1.3)), evenRadius(p, 1)),
      ...[3, 2, 1, 0].map((i) => slat(round(last - i * 4.15))),
      circle(20.2, 14.4, 1.8),
    ],
    lines: [`M20.2 ${round(2 + w)}V13.6`],
  };
}

export const options = { accent: 'rest', maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'window shades', 'window covering', 'block the sun', 'slatted blinds', 'pull cord',
    'close the blinds', 'open the blinds', 'aluminum blinds', 'wooden blinds', 'office blinds',
    'roller shade', 'sun too bright', 'dim the room', 'let light in', 'measure my window',
    'shutters', 'privacy at the window', 'neighbors can see in', 'glare on my screen',
    'strips across the window', 'sun wakes me up', 'string that lifts the slats', 'blackout blinds',
    'persian blinds', 'vertical blinds', 'jalousie', 'made to measure blinds', 'blind fitting',
    'plantation shutters',
  ],
  tr: [
    'jaluzi perde', 'ahşap jaluzi', 'alüminyum jaluzi', 'metal perde', 'stor perde',
    'ipi çekince açılan perde', 'güneşi kes', 'içerisi görünmesin', 'ofis perdesi', 'şeritli perde',
    'jaluziyi kapat', 'perde ölçüsü', 'güneş giriyor', 'odayı karart', 'zebra perde',
    'mutfak perdesi', 'plise perde', 'ışığı ayarla', 'komşu içeri bakıyor',
    'sabah güneş gözüme geliyor', 'ekrana ışık vuruyor', 'ipli kat kat açılan',
    'yatay çubuklu perde', 'pencereye takılan şeritler', 'caluzi', 'güneş kesici', 'persiyen',
    'karartma perdesi', 'storcu', 'dikey perde', 'ölçüye özel perde', 'perde montajı',
    'çıtalı perde',
  ],
};
