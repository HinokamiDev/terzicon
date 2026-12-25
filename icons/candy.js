import { evenRadius, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Candy', tr: 'Şeker' },
  topic: 'Food and drink',
  sectors: ['baby', 'food'],
  words: {
    en: ['sweet', 'sweets', 'treat', 'confectionery'],
    tr: ['şekerleme', 'bonbon', 'bayram şekeri', 'tatlı'],
  },
};

export function draw(p) {
  return {
    body: [rotatePath('M12 6.4A5.6 5.6 0 0 1 12 17.6A5.6 5.6 0 0 1 12 6.4z', -45)],
    details: [rotatePath('M10.6 6L10.6 18M14 6L14 18', -45)].slice(p.simple ? 1 : 0),
    solid: [
      rotatePath(
        path(
          [
            [6, 12],
            [1.2, 7.6],
            [1.2, 16.4],
          ],
          evenRadius(p, 1),
        ),
        -45,
      ),
      rotatePath(
        path(
          [
            [18, 12],
            [22.8, 7.6],
            [22.8, 16.4],
          ],
          evenRadius(p, 1),
        ),
        -45,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sweet tooth', 'twisted wrapper', 'something sweet', 'hard candy', 'toffee', 'gummies',
    'bad for teeth', 'candy shop', 'sugary', 'sweeties', 'party favours', 'candy', 'sweet',
    'sweets', 'wrapped candy', 'sugar', 'treat', 'confectionery', 'halloween candy', 'sweet shop',
    'goodies', 'snack', 'trick or treat',
  ],
  tr: [
    'misafire tutulan', 'kâğıtlı şeker', 'iki ucu bükülmüş', 'ağızda eriyen', 'naneli şeker',
    'jelibon', 'lolipop', 'çocuklara verilen', 'çerez reyonu', 'çay yanı ikram', 'tatlı krizi',
    'diş çürüten', 'ramazan bayramı', 'lokum', 'şeker kutusu', 'şekerleme', 'şeker', 'bonbon',
    'paketli şeker', 'akide şekeri', 'tatlı bir şey', 'bayram şekeri', 'çikolata şeker',
    'abur cubur', 'ikramlık', 'canım tatlı çekti', 'şekerci', 'çocuk şekeri', 'şeker içerir',
    'kağıda sarılı şeker',
  ],
};
