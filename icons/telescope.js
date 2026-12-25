import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Telescope', tr: 'Teleskop' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['space', 'stargazing', 'astronomy', 'sky'],
    tr: ['uzay', 'yıldızları izle', 'gökyüzü', 'astronomi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.2, 12.2],
          [17, 3.4],
          [20, 8.6],
          [4.6, 16.4],
        ],
        evenRadius(p, 1),
      ),
    ],
    solid: [
      path(
        [
          [17.6, 2.2],
          [19.4, 1.6],
          [22.4, 7],
          [21, 8.4],
        ],
        evenRadius(p, 0.6),
      ),
    ],
    lines: [`M12.4 13L8.4 ${round(22 - capInset(p))}M12.4 13L16.4 ${round(22 - capInset(p))}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'look at the stars', 'see the moon', 'planets', 'night sky', 'long tube on tripod',
    'astronomer', 'our vision', 'look ahead', 'looking into the future', 'explore the universe',
    'far away galaxies', 'stargazer', 'telescope', 'astronomy', 'stargazing', 'observatory',
    'observe', 'explore space', 'spyglass', 'space research', 'look far', 'discovery',
    'star viewer', 'science', 'vision',
  ],
  tr: [
    'yıldızlara bakan boru', 'aya bakmak', 'gezegenleri izle', 'gökbilimci',
    'ayağa takılı uzun boru', 'samanyolu', 'uzayı merak ediyorum', 'vizyonumuz', 'geleceğe bakış',
    'keşfet', 'gece gökyüzüne bak', 'yıldız gözlem etkinliği', 'bilim müzesi', 'gökte ne var',
    'teleskop', 'uzay dürbünü', 'gözlem', 'gökyüzü gözlemi', 'astronomi', 'yıldızlara bakmak',
    'rasathane', 'uzak gezegenleri görmek', 'gök bilimi', 'üç ayaklı dürbün', 'gözlemevi',
    'uzay araştırması', 'bilim', 'uzağı görmek',
  ],
};
