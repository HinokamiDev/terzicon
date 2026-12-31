import { capInset, ellipse, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Flute', tr: 'Flüt' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['recorder', 'fife', 'piccolo', 'woodwind'],
    tr: ['yan flüt', 'blokflüt', 'kaval', 'nefesli çalgı'],
  },
};

/** Mouth hole apart from the finger holes on one long tube; the note says that it is not a stick. */
export function draw(p) {
  const hole = (x, r) =>
    `M${round(x - r)} 10A${r} ${r} 0 1 0 ${round(x + r)} 10A${r} ${r} 0 1 0 ${round(x - r)} 10z`;
  const holes = p.simple ? [13, 16.6, 20.2] : [12, 14.8, 17.6, 20.4];
  // The tube swells to a lip plate around the mouth hole.
  const tube =
    'M2.4 7.9L3 7.9C4 7.9 4.2 7.2 5.2 7.2L7.6 7.2C8.6 7.2 8.8 7.9 9.8 7.9L21.8 7.9C22.6 7.9 22.9 8.2 22.9 9L22.9 11C22.9 11.8 22.6 12.1 21.8 12.1L9.8 12.1C8.8 12.1 8.6 12.8 7.6 12.8L5.2 12.8C4.2 12.8 4 12.1 3 12.1L2.4 12.1C1.6 12.1 1.3 11.8 1.3 11L1.3 9C1.3 8.2 1.6 7.9 2.4 7.9z';
  return {
    solid: [
      rotatePath(tube + hole(6.4, 1.45) + holes.map((x) => hole(x, 1.05)).join(''), -45),
      ellipse(2.5, 2.1, -20, 16.8, 19.9),
    ],
    lines: [
      `M${round(19 - p.weight / 2)} 19.8V${round(12.6 + capInset(p))}`,
      // Small drawings straighten the flag, so that it does not close around the stem.
      p.simple
        ? `M${round(19 - p.weight / 2)} 13.6L21 16`
        : `M${round(19 - p.weight / 2)} 13.8C18.4 15.6 21 15.4 21 18`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'flute', 'recorder', 'woodwind', 'fife', 'pipe instrument', 'play flute', 'flautist', 'flutist',
    'wind instrument', 'marching band', 'flute lessons', 'piccolo', 'school recorder',
    'blow into a pipe', 'tin whistle', 'held sideways', 'thin tube with holes',
    'silver tube instrument', 'cover holes with fingers', 'pied piper', 'shepherd music',
    'high pitched instrument', 'magic flute', 'blown instrument', 'music class instrument',
  ],
  tr: [
    'flüt', 'yan flüt', 'blokflüt', 'üflemeli çalgı', 'delikli boru çalgı', 'flüt çalmak',
    'flüt dersi', 'ney', 'kaval', 'bando', 'okul flütü', 'nefesli saz', 'ney üflemek',
    'çoban kavalı', 'pikolo', 'flütçü', 'üflenerek çalınan ince boru', 'yanlamasına tutulan çalgı',
    'parmakla delikleri kapatmak', 'gümüş renkli boru', 'ağızla üflemek', 'üfleyen kişi',
    'müzik dersinde üflenen', 'ilkokul müzik dersi', 'ince uzun çalgı', 'tahta üflemeli',
    'orkestrada ince ses', 'fareli köyün kavalcısı', 'sufi müziği', 'çoban müziği',
  ],
};
