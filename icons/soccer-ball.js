import { around, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Soccer ball', tr: 'Futbol' },
  topic: 'Games and culture',
  sectors: ['baby', 'books'],
  words: {
    en: ['football', 'soccer', 'ball', 'match', 'sports'],
    tr: ['top', 'maç', 'halı saha', 'spor', 'forma'],
  },
  aliases: { sfSymbols: ['soccerball'] },
};

export function draw(p) {
  const seams = around(5, (a) => [a, round(12 + 3.9 * Math.cos(a)), round(12 + 3.9 * Math.sin(a))]);
  return {
    body: [circle(12, 12, 10)],
    dots: [
      path(
        seams.map(([, x, y]) => [x, y]),
        evenRadius(p, 0.4),
      ),
    ],
    details: seams
      .map(
        ([a, x, y]) =>
          `M${x} ${y}L${round(12 + (p.simple ? 10 : 7) * Math.cos(a))} ${round(12 + (p.simple ? 10 : 7) * Math.sin(a))}`,
      )
      .concat(
        p.simple
          ? []
          : seams.map(([a]) => {
              const q = (r, b) =>
                `${round(12 + r * Math.cos(a + b))} ${round(12 + r * Math.sin(a + b))}`;
              return `M${q(10.4, -0.42)}L${q(7, 0)}L${q(10.4, 0.42)}`;
            }),
      ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'is there a game tonight', 'whats the score', 'kick the ball', 'black and white ball',
    'played with feet', 'football boots', 'goalkeeper', 'penalty', 'live score', 'world cup',
    'fan shop', 'football club', 'soccer ball', 'football', 'soccer', 'match', 'goal', 'ball',
    'sport', 'pitch', 'league', 'five a side', 'kickoff', 'team sport',
  ],
  tr: [
    'bu akşam maç var mı', 'maç kaç kaç', 'arkadaşlarla top oynamak', 'ayakla oynanan',
    'siyah beyaz top', 'altıgenli top', 'krampon', 'kaleci', 'gol oldu', 'penaltı', 'futbol okulu',
    'taraftar ürünleri', 'spor malzemeleri', 'canlı skor', 'dünya kupası', 'futbol topu', 'futbol',
    'top', 'maç', 'halı saha', 'gol', 'spor', 'meşin yuvarlak', 'futbol maçı', 'takım', 'lig',
    'saha kiralama', 'futbol haberleri', 'altıgen desenli top', 'antrenman topu',
  ],
};
