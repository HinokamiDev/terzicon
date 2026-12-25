import { evenRadius, path, wheels } from '#draw';

export const about = {
  name: { en: 'Sedan', tr: 'Binek araç' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['passenger car', 'hatchback', 'saloon', 'car side view', 'body type'],
    tr: ['otomobil yandan', 'küçük araba', 'binek otomobil', 'araç tipi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 11.2],
          [5.4, 10.4, 0.4],
          [8.6, 4.8],
          [15, 4.8],
          [19, 10.6, 0.4],
          [22, 12.4],
          [22, 18.4],
          [2, 18.4],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    ...wheels(
      p,
      [
        [6.8, 18.2],
        [17.2, 18.2],
      ],
      2.8,
    ),
    details: ['M5 10.7H19', ...(p.simple ? [] : ['M12 4.8V10.7'])],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sedan car', 'family car', 'four door car', 'compact car', 'city car', 'everyday car',
    'regular car', 'low car', 'side profile of a car', 'three box car', 'car with a trunk',
    'five door hatch', 'commuter car', 'economy car', 'private car', 'sedan models',
    'hatchback models', 'normal car shape', 'small family car',
  ],
  tr: [
    'binek araç', 'binek oto', 'sedan araç', 'hususi araba', 'aile arabası', 'şehir arabası',
    'bagajı ayrı araba', 'üç hacimli araba', 'alçak otomobil', 'normal araba',
    'yandan görünen otomobil', 'dört kapılı araba', 'beş kapılı araba', 'küçük otomobil',
    'gündelik kullanım arabası', 'ekonomik araba', 'şehir içi araç', 'arazi olmayan düz araba',
    'taksi tipi araba', 'binek modelleri', 'sedan modelleri', 'hatchback modelleri',
    'yerden alçak araç', 'işe gidip gelme arabası', 'standart kasa otomobil',
  ],
};
