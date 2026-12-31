import { circle, evenRadius, mirrorPath, path } from '#draw';

export const about = {
  name: { en: 'Tiger', tr: 'Kaplan' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books', 'baby'],
  words: {
    en: ['striped cat', 'big cat', 'bengal tiger'],
    tr: ['çizgili kedi', 'yırtıcı', 'bengal kaplanı'],
  },
};

/** Stripes that grow from the outline on the forehead and the cheeks. */
export function draw(p) {
  const wedge = (outer, inner) => [outer, inner].map((data) => [data, mirrorPath(data)]).flat();
  const stripes = [
    'M10.7 4.6H13.3C13.2 6.4 12.8 8 12 9.2C11.2 8 10.8 6.4 10.7 4.6z',
    ...wedge(
      'M21 10.5L21.6 13.4C19.6 13.7 18 13.4 16.8 12.6C18.4 12.4 19.8 11.7 21 10.5z',
      'M21.5 15.2L20.4 18.2C18.4 18 16.8 17.4 15.8 16.2C17.6 16.5 19.6 16.2 21.5 15.2z',
    ),
  ];
  const face = [
    circle(8.6, 11.4, 1.25),
    circle(15.4, 11.4, 1.25),
    path(
      [
        [9.8, 14.4],
        [14.2, 14.4],
        [12, 17.4],
      ],
      evenRadius(p, 0.8),
    ),
  ];
  const brow = 'M14.6 4.8L16.2 5.2C16 7 15.4 8.2 14.3 8.9C14.6 7.6 14.7 6.2 14.6 4.8z';
  return {
    body: [
      'M12 4C13.4 4 14.7 4.2 15.8 4.6C16.4 2.8 17.8 2 19.2 2.2C21 2.5 21.8 4.2 21.2 6C20.9 6.9 20.4 7.5 19.9 8C21 9.8 21.8 11.8 21.8 14C21.8 19 17.6 22 12 22C6.4 22 2.2 19 2.2 14C2.2 11.8 3 9.8 4.1 8C3.6 7.5 3.1 6.9 2.8 6C2.2 4.2 3 2.5 4.8 2.2C6.2 2 7.6 2.8 8.2 4.6C9.3 4.2 10.6 4 12 4z',
    ],
    dots: [...face, ...stripes, ...(p.simple ? [] : [brow, mirrorPath(brow)])],
    // Cut from beyond the edge, so that no hairline is left there.
    selected: {
      dots: [
        ...face,
        'M10.5 2H13.5C13.4 6 12.8 8 12 9.4C11.2 8 10.6 6 10.5 2z',
        ...wedge(
          'M23.6 9.6L23.6 13.2C20.4 13.9 18.4 13.6 16.7 12.7C19.2 12.5 21 11.6 23.6 9.6z',
          'M23 14.2L21.6 18.4C18.8 18.3 16.8 17.6 15.6 16.2C18.4 16.5 20.6 15.8 23 14.2z',
        ),
      ],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tiger', 'big cat', 'striped cat', 'predator', 'wild cat', 'zoo', 'wildlife', 'feline beast',
    'jungle', 'asian animal', 'year of the tiger', 'carnivore', 'tiger face', 'tiger stripes',
    'bengal tiger', 'siberian tiger', 'tiger cub', 'fierce', 'orange and black stripes',
    'orange with black stripes', 'tony cereal', 'shere khan', 'life of pi', 'tigger',
    'india animal', 'striped hunter', 'detroit team', 'rocky song', 'striped roaring face',
  ],
  tr: [
    'kaplan', 'çizgili kedi', 'büyük kedi', 'yırtıcı hayvan', 'vahşi kedi', 'hayvanat bahçesi',
    'asya hayvanı', 'etobur', 'kedigiller', 'sibirya kaplanı', 'çizgili hayvan', 'yaban hayatı',
    'güçlü hayvan', 'kaplan yılı', 'kaplan yüzü', 'kaplan kafası', 'bengal kaplanı', 'yavru kaplan',
    'kaplan deseni', 'turuncu siyah çizgili', 'turuncu çizgili vahşi kedi', 'çizgili vahşi hayvan',
    'tony', "pi'nin yaşamı", 'yüzü çizgili', 'hint ormanı', 'shere khan', 'kaplan gibi',
    'ormanın çizgili avcısı', 'kaplanlar', 'adana kaplanı', 'çizgili kükreyen',
    'güney kore maskotu', 'nesli azalan büyük kedi',
  ],
};
