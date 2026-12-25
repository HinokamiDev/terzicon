import { capInset, evenRadius, maxRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Police car', tr: 'Polis arabası' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['patrol car', 'squad car', 'cop car', 'police cruiser'],
    tr: ['polis aracı', 'ekip otosu', 'ekip arabası', 'devriye aracı'],
  },
};

export function draw(p) {
  const tire = (x) =>
    path(
      [
        [x, 19, 0],
        [x + 4.2, 19, 0],
        [x + 4.2, 22.4],
        [x, 22.4],
      ],
      maxRadius(p, 1),
    );
  const c = capInset(p);
  return {
    body: [
      path(
        [
          [6.4, 8.4],
          [17.6, 8.4],
          [19.8, 13.4, 0.2],
          [22, 15.2, 0.5],
          [22, 20.4, 0.5],
          [2, 20.4, 0.5],
          [2, 15.2, 0.5],
          [4.2, 13.4, 0.2],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    details: p.simple ? ['M4.6 13.8H19.4'] : ['M4.6 13.6H19.4', 'M6.2 16.9H7.8M16.2 16.9H17.8'],
    cutouts: p.simple ? ['M6 13.8H18'] : ['M6 13.6H18', 'M6.2 16.9H7.8M16.2 16.9H17.8'],
    // The light on the roof, with the beams that a taxi does not have.
    solid: ['M8.6 8.8V7.6A3.4 3.4 0 0 1 15.4 7.6V8.8z', tire(3.2), tire(16.6)],
    lines: [
      `M${round(3 + c * 0.7)} ${round(3 + c * 0.7)}L${round(5.6 - c * 0.5)} ${round(5 - c * 0.4)}`,
      `M${round(21 - c * 0.7)} ${round(3 + c * 0.7)}L${round(18.4 + c * 0.5)} ${round(5 - c * 0.4)}`,
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'police car', 'police', 'cops', 'police vehicle', 'law enforcement', 'call the police',
    'traffic police', 'car with a flashing light', 'pulled over', 'siren on the roof', 'patrol',
    'speeding ticket', 'report a crime', 'police officer', 'highway patrol', 'chase', 'call 911',
    'i got robbed', 'wee woo wee woo', 'blue lights behind me', 'black and white car',
    'sheriff car', 'cruiser', 'car chase', 'getting a ticket', 'highway cop', 'crime news',
  ],
  tr: [
    'polis arabası', 'devriye', 'polis', 'tepe lambalı araba', 'sirenli araba', 'emniyet',
    'kolluk kuvveti', 'trafik polisi aracı', 'polis çağır', 'asayiş', 'trafik ekibi', 'çevirme',
    'polis çevirdi', 'hız cezası', 'ihbar etmek', 'mavi kırmızı ışıklı araba', 'polis geliyor',
    'hırsız girdi polis lazım', '155', '112 yi ara', 'vii vii diye geçen araba',
    'tepesinde ışık yanan araba', 'aynasız arabası', 'polis otosu', 'jandarma aracı', 'kovalamaca',
    'suçlu kovalamak', 'ceza yedim', 'trafik cezası sorgula', 'güvenlik güçleri',
    'asayiş haberleri', 'karakola götürmek',
  ],
};
