import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Circus tent', tr: 'Sirk çadırı' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['circus', 'big top', 'carnival'],
    tr: ['sirk', 'gösteri çadırı', 'panayır'],
  },
};

/** Striped roof, a pennant and a curtain that opens in the middle. */
export function draw(p) {
  const pole = p.weight / 2;
  return {
    body: [
      path(
        [
          [12, 5.4, 0.4],
          [22, 12.4, 0.6],
          [22, 14.6, 0.6],
          [20, 14.6, 0],
          [20, 22, 0.4],
          [4, 22, 0.4],
          [4, 14.6, 0],
          [2, 14.6, 0.6],
          [2, 12.4, 0.6],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    details: [`M3 ${round(14.6 - pole)}H21`],
    cutouts: [`M0 ${round(14.9 - pole)}H24`],
    dots: [
      'M12 6L5.4 14H9.6zM12 6L18.6 14H14.4z',
      'M12 14.6C11.8 18 10.6 20.4 8.6 22H15.4C13.4 20.4 12.2 18 12 14.6z',
    ],
    lines: [`M12 6.6V${round(1.8 + capInset(p))}`],
    solid: ['M12 1.8L17 3.9L12 6z'],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'circus', 'circus tent', 'big top', 'clown show', 'carnival', 'show tent', 'acrobats',
    'funfair', 'event tent', 'family show', 'striped tent', 'fairground', 'juggler', 'trapeze',
    'travelling show', 'circus tickets', 'red and white tent', 'flag on top tent', 'lion tamer',
    'tightrope walker', 'ringmaster', 'popcorn and clowns', 'tent with stripes',
    'come see the show', 'festival marquee', 'circus in town',
  ],
  tr: [
    'sirk', 'sirk çadırı', 'çadırlı gösteri', 'palyaço gösterisi', 'gösteri çadırı',
    'çizgili çadır', 'akrobat', 'şenlik', 'panayır çadırı', 'çocuk etkinliği', 'cambaz', 'karnaval',
    'bayraklı büyük çadır', 'sirke gitmek', 'sirk bileti', 'hokkabaz', 'tepesi bayraklı çadır',
    'kırmızı beyaz çizgili çadır', 'aslan terbiyecisi', 'ip cambazı', 'trapez gösterisi',
    'gezici gösteri', 'şehre sirk geldi', 'büyük gösteri çadırı', 'palyaçolar burada',
    'lunapark alanı', 'festival çadırı', 'fil gösterisi', 'sivri tepeli çadır', 'eğlence alanı',
  ],
};
