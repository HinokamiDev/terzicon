import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Mop', tr: 'Paspas' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['floor mop', 'string mop', 'mopping'],
    tr: ['yer silme', 'yer bezi', 'saçaklı paspas'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const low = round(22 - c);
  // Loose strands, each with its own bend; a closed outline looks like a skirt.
  const strands = p.simple
    ? [
        `M8.4 12C8 16 6.4 18.6 ${round(3.4 + c * 0.6)} ${low}`,
        `M12 12V${low}`,
        `M15.6 12C16 16 17.6 18.6 ${round(20.6 - c * 0.6)} ${low}`,
      ]
    : [
        `M7.8 12C7.6 15.4 5.6 18 ${round(2.4 + c * 0.6)} 19.6`,
        `M10.4 12C10.4 16 9.4 19.4 7.6 ${low}`,
        `M13.6 12C13.6 16 14.6 19.4 16.4 ${low}`,
        `M16.2 12C16.4 15.4 18.4 18 ${round(21.6 - c * 0.6)} 19.6`,
      ];
  return {
    lines: [`M12 ${round(1.8 + c)}V9`, strands.join('')],
    solid: [path(rect(6, 8.6, 12, 4), evenRadius(p, 1.6))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mop', 'floor mop', 'string mop', 'mopping', 'mop the floor', 'wet floor', 'clean the floor',
    'wash the floors', 'housekeeping', 'cleaning lady', 'cleaning service', 'floor cleaner',
    'wipe the floor', 'mop head', 'mop and bucket', 'spilled something', 'kitchen floor is sticky',
    'housework', 'janitor', 'floors are dirty', 'milk on the floor', 'stick with strings',
    'swab the deck', 'microfiber mop', 'swiffer', 'spin mop', 'caution slippery floor',
    'office cleaning', 'wring it out', 'scrub the floor', 'charwoman',
  ],
  tr: [
    'paspas', 'yer silmek', 'saçaklı paspas', 'ıslak zemin', 'paspas yapmak', 'paspas atmak',
    'yer bezi', 'yerleri silmek', 'ev temizliği', 'temizlik hizmeti', 'zemin temizliği',
    'sopalı paspas', 'püsküllü paspas', 'yere bir şey döküldü', 'mutfağı silmek', 'temizlikçi',
    'kat görevlisi', 'paspas ucu', 'çekpas', 'yerler kirlenmiş', 'süt döküldü',
    'ucunda ipler olan sopa', 'saplı yer silme şeyi', 'viledala', 'moplamak', 'tahta silmek',
    'kovayla kullanılan sopa', 'yerleri paklamak', 'sulu temizlik', 'mikrofiber paspas',
    'kaygan zemin levhası', 'ofis temizliği', 'merdiven silme hizmeti',
  ],
};
