import { capInset, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Stairs', tr: 'Merdiven' },
  topic: 'Stores and places',
  sectors: ['home', 'travel'],
  words: {
    en: ['steps', 'upstairs', 'staircase'],
    tr: ['basamak', 'üst kat', 'kat çıkma', 'adım adım'],
  },
  aliases: { sfSymbols: ['stairs'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [2 + capInset(p), 20],
          [7.2, 20],
          [7.2, 15.2],
          [12.2, 15.2],
          [12.2, 10.4],
          [17.2, 10.4],
          [17.2, 5.6],
          [22 - capInset(p), 5.6],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stairway', 'stairwell', 'flight of stairs', 'go up', 'go down', 'downstairs', 'climb',
    'climb stairs', 'floors', 'next floor', 'take the stairs', 'no elevator', 'no lift',
    'fire escape', 'zigzag going up', 'one step at a time', 'level up', 'stages', 'duplex',
    'two storey house',
  ],
  tr: [
    'basamaklar', 'merdivenler', 'merdivenle çık', 'yukarı çık', 'aşağı in', 'alt kata in',
    'üst kata çık', 'kaçıncı kat', 'kat planı', 'katlar arası', 'asansör yok mu', 'asansör bozuk',
    'yangın merdiveni', 'acil çıkış merdiveni', 'bina içi merdiven', 'zikzak yükselen çizgi',
    'dubleks ev', 'iki katlı ev', 'basamak basamak', 'kademe kademe', 'aşama atla',
    'kademeli ilerleme', 'yürüyerek çık', 'merdiven çıkmak zor', 'ayak altındaki basamaklar',
    'seviye atla',
  ],
};
