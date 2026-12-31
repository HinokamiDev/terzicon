import { round } from '#draw';

export const about = {
  name: { en: 'Fist', tr: 'Yumruk' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['raised fist', 'clenched fist', 'solidarity'],
    tr: ['sıkılı yumruk', 'havaya kalkan yumruk', 'dayanışma'],
  },
};

const FIST =
  'M3.5 6.24A2.84 2.84 0 0 1 7.61 3.7A2.84 2.84 0 0 1 11.89 2.82A2.84 2.84 0 0 1 16.3 3.35A2.84 2.84 0 0 1 20.5 5.84V13C20.5 16.6 18.4 17.4 18.4 22H6C6 17.6 3.5 16.4 3.5 12z';

// Neighboring fingers share one line, so that there is air inside each of them.
/** Raised fist: four curled fingers and the thumb over them. */
export function draw(p) {
  const half = p.weight / 2;
  const pitch = (17 - p.weight) / 4;
  const wall = (i) => round(3.5 + half + pitch * i);
  const r = round(pitch / 2);
  const tops = [3.4, 2.2, 2, 3].map((top) => round(top + half + r));
  const fingers = tops.map(
    (top, i) => `M${wall(i)} ${i ? 9.6 : 12.4}V${top}A${r} ${r} 0 0 1 ${wall(i + 1)} ${top}V9.6`,
  );
  const bottom = round(22 - half);
  return {
    lines: [
      fingers.join('') +
        `M${wall(4)} 9V13C${wall(4)} 16 17.6 17 17.4 ${bottom}H7C6.8 17.4 ${wall(0)} 16 ${wall(0)} 12`,
      `M${wall(4)} 9.8H11.4A2.4 2.4 0 0 0 10.8 14.5L15 15.7`,
    ],
    selected: {
      body: [FIST],
      details: ['M7.9 5.4V9.4M12 4.8V8M16.1 5V8M21 9.8H11.4A2.4 2.4 0 0 0 10.8 14.5L15 15.7'],
      lines: null,
    },
  };
}

export const options = { maxWeight: 1.9, tintOutline: () => [FIST] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fist', 'raised fist', 'clenched fist', 'closed fist', 'solidarity', 'power to the people',
    'protest', 'resistance', 'stay strong', 'fight for it', 'fist in the air',
    'rock in rock paper scissors', 'activism', 'united we stand', 'punch', 'fight back',
    'fist bump', 'angry hand', 'closed hand', 'rock paper scissors', 'revolution',
    'solidarity march', 'knuckles', 'raised hand closed', 'strength gesture',
  ],
  tr: [
    'yumruk', 'sıkılı yumruk', 'havada yumruk', 'yumruk kaldırmak', 'dayanışma', 'direniş',
    'protesto', 'hak aramak', 'mücadele', 'güçlü kal', 'taş kağıt makas taş', 'omuz omuza',
    'birlikten kuvvet doğar', 'yumruk atmak', 'pes etme', 'yumruğunu sıkmak', 'sıkılmış el',
    'çak bakalım', 'yumruk tokuşturmak', 'güçlü ol', 'devrim', 'eylem', 'hakkını ara', 'öfkeli el',
    'taş kağıt makas', 'sendika',
  ],
};
