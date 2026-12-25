import { circle, evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Drum', tr: 'Davul' },
  topic: 'Games and culture',
  sectors: ['baby', 'books'],
  words: {
    en: ['drums', 'percussion', 'beat', 'snare'],
    tr: ['bateri', 'ritim', 'trampet', 'düğün davulu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2.4, 9.4, 19.2, 12.6), evenRadius(p, 2))],
    details: [
      line(
        p.simple
          ? [
              [2.4, 20],
              [7.2, 11],
              [12, 20],
              [16.8, 11],
              [21.6, 20],
            ]
          : [
              [2.4, 20.4],
              [7.2, 11.4],
              [12, 20.4],
              [16.8, 11.4],
              [21.6, 20.4],
            ],
        noRadius(p),
      ),
    ],
    lines: ['M12 7L5.4 3M12.4 7L18.6 3'],
    solid: [circle(5, 2.9, 0.01), circle(19, 2.9, 0.01)].slice(2),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'drum', 'drums', 'drumsticks', 'percussion', 'beat', 'rhythm', 'drummer', 'drum kit', 'snare',
    'instrument', 'drum roll', 'marching band', 'noisy neighbor drumming', 'bang on it',
    'learn to play drums', 'bongo', 'hit with sticks', 'rhythm workshop', 'bass drum',
    'school band', 'boom boom', 'ba dum tss', 'keep the beat', 'tom tom',
  ],
  tr: [
    'davul', 'trampet', 'bateri', 'tokmak', 'davul çubuğu', 'baget', 'ritim', 'vurmalı çalgı',
    'ramazan davulu', 'bando', 'müzik aleti', 'davulcu', 'tempo tut', 'perküsyon', 'davul zurna',
    'üst komşu davul çalıyor', 'sahura kaldıran', 'gümbürtü', 'düğün dernek', 'gelin alma',
    'dümtek', 'darbuka', 'asker uğurlama', 'ritim tutmak', 'bateri kursu', 'çubukla vurulan çalgı',
    'davulun sesi', 'deri gerilmiş kasnak', 'ritim atölyesi', 'halay', 'kös',
  ],
};
