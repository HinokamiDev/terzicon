import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Theft', tr: 'Hırsızlık' },
  topic: 'Account and security',
  sectors: ['electronics'],
  words: { en: ['thief', 'incognito'], tr: ['çalınma', 'gizli mod'] },
};

export function draw(p) {
  const eye = (x) => `M${round(x - 1.5)} 16a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0z`;
  return {
    body: [
      path(
        [
          [7.4, 2],
          [16.6, 2],
          [18.2, 10.4, 0],
          [5.8, 10.4, 0],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    lines: [`M${round(2 + capInset(p))} 9.8H${round(22 - capInset(p))}`],
    solid: [
      // A mask with two eyes; the eyes run the other way round, which cuts them out.
      `M3.4 12.6H20.6C21 17.2 19 20.6 16.2 20.6C14 20.6 13.6 18.8 12 18.8S10 20.6 7.8 20.6C5 20.6 3 17.2 3.4 12.6z${eye(7.8)}${eye(16.2)}`,
    ],
  };
}

export const options = { maxWeight: 2.3, tintOutline: (shape) => shape.lines };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'theft', 'thief', 'stolen', 'burglary', 'robbery', 'burglar', 'incognito',
    'my phone was stolen', 'theft cover', 'private browsing', 'anonymous', 'masked person',
    'someone took my wallet', 'broke into my house', 'pickpocket', 'detective', 'spy',
    'hat and glasses', 'crook', 'browse without history', 'lost or stolen', 'car got stolen',
    'call the police', 'unknown person',
  ],
  tr: [
    'hırsızlık', 'hırsız', 'çalındı', 'çalınma', 'soygun', 'telefonum çalındı', 'maskeli adam',
    'gizli mod', 'kimliği gizle', 'çalıntı', 'hırsızlık teminatı', 'soyulduk', 'gizli gezinme',
    'şapkalı gözlüklü adam', 'cüzdanımı çaldılar', 'eve girdiler', 'aşırdılar', 'yankesici',
    'kapkaç', 'gasp', 'polis çağır', 'geçmişe kaydetme', 'iz bırakmadan gez', 'dedektif', 'ajan',
    'kimliği belirsiz', 'kayıp ve çalıntı', 'arabam çalındı', 'evde yokken soyulma', 'fötr şapkalı',
  ],
};
