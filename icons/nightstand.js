import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Nightstand', tr: 'Komodin' },
  topic: 'Furniture and tableware',
  sectors: ['home'],
  words: {
    en: ['bedside table', 'chest of drawers', 'dresser'],
    tr: ['başucu', 'çekmeceli dolap', 'konsol', 'şifonyer'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2.6, 4, 18.8, 14.4), evenRadius(p, 2))],
    details: ['M2.6 11.2H21.4', 'M10.4 7.6H13.6M10.4 14.8H13.6'],
    lines: [`M5.6 18.4V${round(22 - capInset(p))}M18.4 18.4V${round(22 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'night table', 'bedside cabinet', 'bedside drawer', 'side table with drawers', 'drawer unit',
    'small cabinet', 'bedroom furniture', 'bedroom set', 'lowboy', 'commode', 'sideboard',
    'cupboard with drawers', 'little table by bed', 'where i put my glasses', 'lamp table',
    'two drawer unit', 'storage furniture', 'drawers', 'furniture for bedroom', 'bedside storage',
  ],
  tr: [
    'komodin', 'başucu dolabı', 'başucu sehpası', 'yatak yanı dolap',
    'yatağın yanındaki küçük dolap', 'gece lambası sehpası', 'küçük çekmeceli mobilya',
    'çekmeceli sehpa', 'çekmeceli ünite', 'gözlüğümü koyacağım yer',
    'yatarken telefonu koyduğum yer', 'ufak dolap', 'komot', 'keson', 'yatak odası mobilyası',
    'yatak odası takımı', 'küçük mobilya', 'depolama mobilyası', 'çorap çekmecesi',
    'çamaşır çekmecesi', 'iki çekmeceli', 'ayaklı küçük dolap', 'eşyaları koyacak çekmece',
    'antre dolabı', 'yatak odası reyonu',
  ],
};
