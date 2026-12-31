import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Saxophone', tr: 'Saksafon' },
  topic: 'Sound and video',
  sectors: ['books'],
  words: {
    en: ['sax', 'jazz', 'woodwind'],
    tr: ['saksofon', 'caz', 'nefesli çalgı'],
  },
};

/** Thin neck, a tube that gets wider, the bell that turns back up, and keys. */
export function draw(p) {
  const c = capInset(p);
  const keys = p.simple
    ? []
    : [
        [8.8, 16.2],
        [11, 19.4],
        [14.6, 19.2],
      ];
  return {
    lines: [
      `M9.6 7V5.4A2.4 2.4 0 0 0 5.4 3.8L${round(2 + c)} ${round(7 - c)}`,
      `M7.4 9.8H${round(4.2 + c)}M6.8 13.6H${round(3.4 + c)}`,
    ],
    solid: [
      'M8 6L11.4 6L10.9 14.8C10.8 16.4 11.5 17.2 12.6 17.2C13.8 17.2 14.4 16.4 14.4 14.8C14.4 12.4 14.2 10.8 12.8 8.6L22 8.6C20 10.4 19.4 12.6 19.4 15.2C19.4 19.4 16.8 22 12.6 22C8.4 22 5.8 19.6 6.2 15.2z' +
        keys.map(([x, y]) => circle(x, y, 0.85)).join(''),
    ],
  };
}
export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'saxophone', 'sax', 'jazz', 'woodwind', 'jazz music', 'saxophonist', 'live music',
    'blow instrument', 'blues', 'alto sax', 'tenor sax', 'jazz club', 'jazz band', 'smooth jazz',
    'sax solo', 'jazz night', 'curved gold instrument', 'careless whisper', 'lisa simpson',
    'new orleans', 'looks like a pipe', 'romantic music', 'shiny brass keys', 'kenny g',
    'reed instrument', 'sax lessons',
  ],
  tr: [
    'saksafon', 'saksofon', 'nefesli çalgı', 'üflemeli çalgı', 'caz', 'caz müziği',
    'altın renkli boru', 'saksafon çalmak', 'canlı müzik', 'kıvrık boru', 'caz kulübü',
    'caz gecesi', 'saksafoncu', 'alto saksafon', 'blues', 'caz festivali', 's şeklinde nefesli',
    'altın sarısı çalgı', 'careless whisper', 'pipo gibi kıvrık çalgı', 'ağzı yukarı bakan boru',
    'romantik müzik', 'simpsonlardaki lisa', 'üflenen altın çalgı', 'tuşlu üflemeli',
    'saksafon dersi', 'gece kulübü müziği', 'saksofoncu', 'new orleans', 'dudakla üflenen',
  ],
};
