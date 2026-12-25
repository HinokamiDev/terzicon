import { evenRadius, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Saw', tr: 'Testere' },
  topic: 'Home and electronics',
  sectors: ['home'],
  words: {
    en: ['hand saw', 'woodworking', 'carpenter', 'cut wood'],
    tr: ['el testeresi', 'marangoz', 'ahşap kesme'],
  },
};

/** Toothed blade and a closed grip. */
export function draw(p) {
  // The teeth hang from the lower edge of the blade.
  const edge = (x) => 12.6 + (x - 2) * 0.26;
  const step = p.simple ? 3.1 : 2.5;
  const teeth = Array.from({ length: p.simple ? 4 : 5 }, (_, i) => 2 + i * step).map((x) =>
    path(
      [
        [x, edge(x) - 0.6],
        [x + step, edge(x + step) - 0.6],
        [x + step, edge(x + step)],
        [x + step * 0.56, edge(x + step * 0.56) + 2.4],
        [x, edge(x)],
      ].map(([a, b]) => [round(a), round(b)]),
      noRadius(p),
    ),
  );
  return {
    body: [
      path(
        [
          [2, 6.4, 0.6],
          [15.4, 5, 0],
          [15.4, edge(15.4), 0],
          [2, 12.6, 0],
        ],
        evenRadius(p, 1),
      ),
      path(
        [
          [14.2, 3.8],
          [19.4, 3.8],
          [22, 19.4],
          [14.2, 19.4],
        ],
        evenRadius(p, 2.6),
      ),
    ],
    solid: teeth,
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'saw', 'hand saw', 'handsaw', 'cut wood', 'sawing', 'woodworking', 'carpenter', 'carpentry',
    'sharp teeth tool', 'lumber', 'cut to size', 'diy tools', 'timber cutting', 'prune branches',
    'hacksaw', 'saw blade', 'joinery', 'jagged blade with a handle', 'circular saw', 'chainsaw',
    'jigsaw tool', 'sawmill', 'cut a plank', 'cabinet maker', 'back and forth cutting', 'sawdust',
    'trim the tree limbs', 'cut plywood', 'custom cut boards',
  ],
  tr: [
    'testere', 'el testeresi', 'tahta kesmek', 'ahşap kesme', 'marangoz', 'marangozluk',
    'dişli kesici', 'kereste', 'ölçüye göre kesim', 'dal kesmek', 'budama testeresi', 'hırdavat',
    'odun kesmek', 'kesici alet', 'ahşap atölyesi', 'demir testeresi', 'bıçkı', 'hızar',
    'desteremi bulamadım', 'destere', 'dekupaj', 'daire testere', 'motorlu testere',
    'dişli uzun bıçak', 'odun hazırlamak', 'ağaç dalını kesmek', 'doğramacı', 'mobilya atölyesi',
    'suntayı ortadan böl', 'parke kesimi', 'lazım olan boyda kes', 'tahta talaşı',
    'ileri geri kesilen alet',
  ],
};
