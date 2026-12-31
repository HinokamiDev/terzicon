import { circle, round } from '#draw';

export const about = {
  name: { en: 'OK hand', tr: 'Tamam eli' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['okay gesture', 'perfect sign', 'okay'],
    tr: ['tamam işareti', 'okey', 'mükemmel işareti'],
  },
};

const HAND =
  'M2 14.4V8.13A2.73 2.73 0 0 1 5.57 5.53A2.73 2.73 0 0 1 9.64 3.15A2.73 2.73 0 0 1 14.6 4.73V8.1A5.4 5.4 0 0 1 20 17.3C17.4 20.4 14 22 9.6 22C4.8 22 2 18.8 2 14.4z';

/** Thumb and index finger make a ring, the other three stand up. */
export function draw(p) {
  const half = p.weight / 2;
  const pitch = (12.6 - p.weight) / 3;
  const wall = (i) => round(2 + half + pitch * i);
  const r = round(pitch / 2);
  const tops = [5.4, 2.8, 2].map((top) => round(top + half + r));
  const ends = [11.6, 11.6, 9.4];
  const fingers = tops.map(
    (top, i) => `M${wall(i)} 12.4V${top}A${r} ${r} 0 0 1 ${wall(i + 1)} ${top}V${ends[i]}`,
  );
  const bottom = round(22 - half);
  return {
    lines: [
      fingers.join('') +
        `M${wall(0)} 12V14.4C${wall(0)} 18.4 5.4 ${bottom} 9.6 ${bottom}C13.8 ${bottom} 17 19.8 19 17.2`,
      circle(16.5, 13.4, round(5.5 - half)),
    ],
    selected: {
      body: [HAND],
      dots: [circle(16.5, 13.4, 3.3)],
      details: ['M6.5 6.4V11.6M10.1 4.4V11.6'],
      lines: null,
    },
  };
}

export const options = { maxWeight: 1.9, tintOutline: () => [HAND] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'ok hand', 'okay gesture', 'okay sign', 'perfect', 'just right', 'excellent', 'all good',
    'awesome', 'got it', 'nice one', 'chefs kiss', 'finger circle', 'hand sign ok', 'spot on',
    'looks good to me', 'thumb and finger circle', 'diver signal', 'chef kiss', 'sounds good',
    'no problem', 'approved', 'three fingers up', 'a okay',
  ],
  tr: [
    'tamam eli', 'tamam işareti', 'okey', 'okey işareti', 'elle tamam', 'parmak halkası', 'süper',
    'mükemmel', 'kusursuz', 'on numara', 'her şey yolunda', 'tam kıvamında', 'işte bu', 'oldu bu',
    'el hareketi tamam', 'çok iyi olmuş', 'parmakla yuvarlak yapmak', 'başparmak ve işaret parmağı',
    'harika olmuş', 'nefis işareti', 'sorun yok', 'dalgıç işareti', 'onaylıyorum', 'anlaştık',
    'lezzet işareti', 'üç parmak havada', 'aynen öyle',
  ],
};
