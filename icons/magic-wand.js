import { evenRadius, path, sparkle } from '#draw';

export const about = {
  name: { en: 'Magic wand', tr: 'Sihirli değnek' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['auto enhance', 'magic', 'one tap fix', 'retouch'],
    tr: ['otomatik düzelt', 'tek dokunuşla güzelleştir', 'sihir', 'iyileştir'],
  },
  aliases: { sfSymbols: ['wand.and.stars'], lucide: ['wand-sparkles', 'wand'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [13.4, 7],
          [17, 10.6],
          [5.6, 22],
          [2, 18.4],
        ],
        evenRadius(p, 0.9),
      ),
    ],
    details: ['M10.6 9.8L14.2 13.4'],
    solid: [sparkle(18.8, 4.8, 2.9), sparkle(9, 4.6, 2.3), sparkle(19.4, 14.8, 2.3)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'magic wand', 'wand', 'wizard wand', 'fairy wand', 'cast a spell', 'magician', 'witch', 'spell',
    'abracadabra', 'make a wish', 'magic show', 'sorcery', 'auto fix', 'magic tool', 'wizard',
    'sparkle wand', 'ai enhance', 'generate with ai', 'one click fix', 'setup wizard',
  ],
  tr: [
    'sihirli asa', 'sihirli değnek', 'büyücü asası', 'peri asası', 'büyü yap', 'cadı', 'büyücü',
    'sihirbaz değneği', 'yıldız uçlu asa', 'abrakadabra', 'sihir gösterisi', 'büyülü', 'dilek tut',
    'illüzyon', 'sihirli çubuk', 'yapay zeka ile yap', 'tek tıkla güzelleştir', 'büyü',
    'yıldızlı çubuk', 'parıltılı değnek', 'sihirbaz', 'otomatik ayarla', 'kendiliğinden hallet',
    'akıllı araç',
  ],
};
