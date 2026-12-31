import { circle, evenRadius, mirrorPath, path } from '#draw';

export const about = {
  name: { en: 'Hamster', tr: 'Hamster' },
  topic: 'Weather and nature',
  sectors: ['home', 'baby'],
  words: {
    en: ['small pet', 'rodent'],
    tr: ['kemirgen', 'küçük evcil hayvan'],
  },
};

/** Stuffed cheeks far wider than the head, a pale blaze and two front teeth. */
export function draw(p) {
  const fur =
    'M13 3.6C13 6 14.2 7.4 16.2 7.7C17.8 7.9 18.7 8.6 19.3 10.4L19.4 9.8C19.4 8.8 19.2 7.9 18.8 7L14.8 4C14.2 3.8 13.6 3.7 13 3.6z';
  // Small drawings fill the ears, where a sliver of light would be left.
  const ear =
    'M14.8 4C15.4 2.6 16.5 1.8 17.8 1.9C19.5 2 20.5 3.5 20.1 5.1C19.9 5.9 19.4 6.6 18.8 7z';
  const teeth = p.simple
    ? ['M10.6 15.8H13.4V17.9H10.6z']
    : [
        'M10.1 16.2H11.7V18.8H11A0.9 0.9 0 0 1 10.1 17.9z',
        'M12.3 16.2H13.9V17.9A0.9 0.9 0 0 1 13 18.8H12.3z',
      ];
  return {
    body: [
      'M12 3.6C13.1 3.6 14 3.7 14.8 4C15.4 2.6 16.5 1.8 17.8 1.9C19.5 2 20.5 3.5 20.1 5.1C19.9 5.9 19.4 6.6 18.8 7C19.2 7.9 19.4 8.8 19.4 9.8C21.4 10.8 22.6 12.8 22.6 15.2C22.6 19 19.6 21.4 16.2 21.4C14.8 21.4 13.4 21 12 21C10.6 21 9.2 21.4 7.8 21.4C4.4 21.4 1.4 19 1.4 15.2C1.4 12.8 2.6 10.8 4.6 9.8C4.6 8.8 4.8 7.9 5.2 7C4.6 6.6 4.1 5.9 3.9 5.1C3.5 3.5 4.5 2 6.2 1.9C7.5 1.8 8.6 2.6 9.2 4C10 3.7 10.9 3.6 12 3.6z',
    ],
    solid: p.simple ? [fur, mirrorPath(fur), ear, mirrorPath(ear)] : [fur, mirrorPath(fur)],
    dots: [
      circle(8.6, 11, 1.25),
      circle(15.4, 11, 1.25),
      path(
        [
          [10.2, 12.8],
          [13.8, 12.8],
          [12, 14.8],
        ],
        evenRadius(p, 0.4),
      ),
      ...teeth,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hamster face', 'rodent', 'small pet', 'pet hamster', 'hamster wheel', 'chubby cheeks',
    'guinea pig like', 'cute pet', 'hamster cage', 'furry pet', 'food for my hamster',
    'stuffed cheeks', 'first pet for kids', 'two front teeth', 'gerbil', 'runs in a wheel',
    'saves food in its cheeks', 'running wheel pet', 'fits in your palm', 'eats sunflower seeds',
    'pet shop animal', 'small cage animal', 'round fluffy rodent', 'sawdust bedding', 'hamtaro',
    'hamster ball', 'keeps running nowhere',
  ],
  tr: [
    'hamster', 'hamster yüzü', 'kemirgen', 'evcil kemirgen', 'tombul yanaklı', 'çarkta dönen',
    'küçük evcil hayvan', 'gine domuzu benzeri', 'hamster kafesi', 'sevimli yüz hamster',
    'fare gibi evcil', 'hamster maması', 'yanakları şiş', 'hamster çarkı', 'hamsterıma yem',
    'yanağında yemek saklayan', 'çocuğa ilk hayvan', 'gonzales', 'iki ön dişli',
    'avuç içi kadar hayvan', 'kafeste dönen küçük hayvan', 'tekerlekte koşan',
    'petshoptaki küçük hayvan', 'çekirdek yiyen', 'talaşta yaşayan', 'gece ses çıkaran evcil',
    'minik tüylü top', 'kısa kuyruklu fareye benzeyen', 'hamsterlar', 'yuvarlak kulaklı',
    'kafes hayvanı', 'tombik kemirgen', 'şişman yanak',
  ],
};
