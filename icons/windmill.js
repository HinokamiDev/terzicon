import { ellipse, evenRadius, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Windmill', tr: 'Yel değirmeni' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['mill', 'grain mill', 'Dutch windmill'],
    tr: ['değirmen', 'rüzgâr değirmeni', 'un değirmeni'],
  },
};

const turn = (points, degrees) => {
  const cos = Math.cos((degrees * Math.PI) / 180);
  const sin = Math.sin((degrees * Math.PI) / 180);
  return points.map(([u, v]) => [round(12 + u * cos - v * sin), round(9.6 + u * sin + v * cos)]);
};

// One sail: an arm with a paddle on its trailing side.
const sail = [
  [0, -0.8],
  [8.6, -0.8],
  [8.6, 2.1],
  [3.6, 2.1],
  [3.6, 0.8],
  [0, 0.8],
];

// Air around the two sails in front of the filled tower.
const air = [
  [0, -2.2],
  [11, -2.2],
  [11, 3.4],
  [0, 3.4],
];

/** Four sails in front of a tower that gets narrower to the top. */
export function draw(p) {
  const sharp = noRadius(p);
  const tower = (left, right) =>
    path(
      [
        [9.6, 10.6, 0],
        [14.4, 10.6, 0],
        [right, 22, 0.4],
        [left, 22, 0.4],
      ],
      evenRadius(p, 1),
    );
  return {
    body: [tower(5.8, 18.2)],
    // The hub closes the small corners between the sails and the tower.
    solid: [
      ...[45, 135, 225, 315].map((degrees) => path(turn(sail, degrees), sharp)),
      ellipse(1.9, 1.9, 0, 12, 9.6),
    ],
    dots: ['M10.5 22V19.9A1.5 1.5 0 0 1 13.5 19.9V22z'],
    selected: {
      // A little narrower, so that the air runs out of its sides without leaving splinters.
      body: [tower(6.4, 17.6)],
      gap: [45, 135].map((degrees) => path(turn(air, degrees), sharp)),
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'windmill', 'mill', 'dutch windmill', 'old mill', 'flour mill', 'grain mill', 'holland',
    'netherlands', 'sails turning', 'miller', 'countryside', 'farm mill', 'stone mill',
    'village mill', 'tilting at windmills', 'historic mill', 'grind wheat', 'four blades on tower',
    'powered by wind', 'amsterdam trip', 'mini golf obstacle', 'blades turning in wind',
    'sancho panza', 'making flour', 'santorini', 'crossed sails', 'old farm tower',
  ],
  tr: [
    'yel değirmeni', 'değirmen', 'rüzgar değirmeni', 'un değirmeni', 'hollanda',
    'alaçatı değirmeni', 'bozcaada değirmeni', 'taş değirmen', 'eski değirmen', 'değirmenci',
    'buğday öğütmek', 'köy değirmeni', 'kanatlı değirmen', 'don kişot', 'un öğütme',
    'tarihi değirmen', 'dört kanatlı kule', 'kanatları dönen yapı', 'rüzgarla dönen',
    'bodrum tepesindeki', 'un yapılan yer', 'hollanda manzarası', 'çapraz kanatlı ev',
    'amsterdam gezisi', 'rüzgarla un öğüten', 'rüzgar gücü', 'tepedeki taş kule', 'beyaz taş kule',
    'mini golf engeli', 'sanço panza',
  ],
};
