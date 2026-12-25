import { circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Eye scan', tr: 'Göz tarama' },
  topic: 'Account and security',
  sectors: ['software', 'electronics'],
  words: {
    en: ['iris scan', 'retina scan', 'iris recognition', 'eye tracking'],
    tr: ['iris tarama', 'retina tarama', 'göz tanıma', 'göz takibi'],
  },
};

export function draw(p) {
  const a = round(2 + p.weight / 2);
  const b = round(22 - p.weight / 2);
  return {
    body: [
      'M3.4 12C5.6 8.6 8.6 6.8 12 6.8S18.4 8.6 20.6 12C18.4 15.4 15.4 17.2 12 17.2S5.6 15.4 3.4 12z',
    ],
    dots: [circle(12, 12, 1.8)],
    lines: [
      [
        [a, 7.6],
        [a, a],
        [7.6, a],
      ],
      [
        [16.4, a],
        [b, a],
        [b, 7.6],
      ],
      [
        [b, 16.4],
        [b, b],
        [16.4, b],
      ],
      [
        [7.6, b],
        [a, b],
        [a, 16.4],
      ],
    ].map((corner) => line(corner, evenRadius(p, 3))),
  };
}

export const options = { maxWeight: 1.9, inkDots: true };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scan my eye', 'unlock with my eyes', 'eye in a frame', 'eye inside corners', 'eye recognition',
    'look at the camera', 'gaze tracking', 'iris unlock', 'eye test', 'vision scan',
    'identity check by eye', 'retinal scanner', 'eye exam', 'eye scanner at the door',
    'recognize me by my eyes', 'spy movie door scanner', 'put your eye up close', 'pupil scan',
    'biometric eye check', 'airport iris gate', 'eye pressure test', 'retina photo',
    'book an eye test', 'laser eye measurement', 'where do people look', 'ocular scan',
  ],
  tr: [
    'gözle giriş', 'gözümü tara', 'göz okuma', 'gözle kilit açma', 'çerçeve içinde göz',
    'köşeler arasında göz', 'iris okuyucu', 'retina okuyucu', 'kameraya bak',
    'gözle kimlik doğrulama', 'göz muayenesi', 'bakış takibi', 'göz ölçümü', 'göz ile tanıma',
    'gözümden tanısın', 'filmlerdeki göz okutmalı kapı', 'gözünü makineye tutmak',
    'dört köşe arasında göz', 'gözbebeği okutma', 'biyometrik göz kontrolü',
    'havaalanında göz okutma', 'ayris tarama', 'göz dibi çekimi', 'göz tansiyonu ölçümü',
    'göz numarama baktıracağım', 'lazer göz ölçümü', 'göz taraması randevusu', 'optisyen ölçümü',
    'reklamda nereye bakılıyor',
  ],
};
