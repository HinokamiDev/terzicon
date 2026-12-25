import { circle, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Bicycle', tr: 'Bisiklet' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['bike', 'cycling', 'bike lane', 'rent a bike'],
    tr: ['bisiklet yolu', 'pedal', 'bisiklet kirala'],
  },
  aliases: { sfSymbols: ['bicycle'] },
};

export function draw(p) {
  const r = round(4.6 - p.weight / 2);
  return {
    lines: [
      circle(6.6, 15.8, r),
      circle(17.4, 15.8, r),
      line(
        [
          [6.6, 15.8],
          [9.6, 9],
          [15.4, 9],
          [11.6, 15.8],
          [6.6, 15.8],
        ],
        noRadius(p),
      ),
      line(
        [
          [17.4, 15.8],
          [14.6, 5.4],
          [17.6, 5.4],
        ],
        noRadius(p),
      ),
      ...(p.simple ? ['M7.8 6.4H10.6'] : ['M9.6 9L8.8 6.4M7 6.4H10.8']),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'commute without a car', 'pushbike', 'pedals and two wheels', 'electric bike', 'ebike',
    'bike shop', 'bike repair', 'kids bike', 'go for a ride', 'cycle route', 'cycle path',
    'bike courier', 'bicycle', 'bike', 'cycling', 'cycle', 'cyclist', 'bike lane', 'bike rental',
    'bike parking', 'mountain bike', 'ride a bike', 'eco transport', 'two wheels',
  ],
  tr: [
    'arabasız ulaşım', 'işe pedalla gitmek', 'çocuğa karne hediyesi', 'iki tekerlekli pedallı',
    'zincirli tekerlekli araç', 'vitesli', 'elektrikli bisiklet', 'bisiklet tamiri',
    'sağlıklı ulaşım', 'spor için sürmek', 'kasklı sürüş', 'bisiklet turu yap', 'bisiklet kurye',
    'sahilde tur atmak', 'çocuk bisikleti', 'bisiklet', 'pisiklet', 'bisiklete binmek', 'pedal',
    'iki tekerlek', 'bisiklet yolu', 'bisiklet kiralama', 'bisiklet parkı', 'pedal çevirmek',
    'dağ bisikleti', 'çevreci ulaşım', 'bisiklet turu', 'spor', 'bisikletle gitmek', 'velespit',
  ],
};
