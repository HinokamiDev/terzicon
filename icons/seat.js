import { evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Seat', tr: 'Koltuk' },
  label: { en: 'Interior', tr: 'İç mekân' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['interior', 'cabin'], tr: ['iç mekan', 'iç mekân', 'ferah iç mekan'] },
};

export function draw(p) {
  const soft = evenRadius(p, 2.2);
  return {
    body: [
      path(
        [
          [3.6, 7.6, 0.8],
          [9, 7.6],
          [11.2, 13, 0.6],
          [20.4, 13],
          [20.4, 18.8],
          [6.6, 18.8],
        ],
        soft,
      ),
    ],
    solid: [
      path(
        [
          [2.4, 2],
          [7, 2],
          [8, 6],
          [3.4, 6],
        ],
        evenRadius(p, 1.3),
      ),
    ],
    lines: [ground(p, 7.6, 21.4, 22.4)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'seat', 'car seat', 'interior', 'chair', 'seating', 'cabin', 'driver seat', 'passenger seat',
    'seat selection', 'upholstery', 'seat heating', 'seats', 'where do i sit', 'thing you sit on',
    'pick my spot', 'window or aisle', 'how many people fit', 'seven seater', 'back row',
    'reclining chair', 'leather interior', 'headrest and cushion', 'book a place', 'sit down',
  ],
  tr: [
    'koltuk', 'araç koltuğu', 'oturak', 'iç mekan', 'araç içi', 'sürücü koltuğu', 'kabin',
    'koltuk ısıtma', 'oturma yeri', 'yolcu koltuğu', 'koltuk sayısı', 'yandan koltuk',
    'deri döşeme', 'döşeme', 'koltuk seç', 'arabada oturduğum yer', 'kaç kişi oturur',
    'beş kişilik', 'yedi kişilik', 'sırtımı yaslıyorum', 'rahat oturmak istiyorum', 'yer seç',
    'nereye oturacağım', 'cam kenarı', 'bilet yerim', 'sandalye', 'minder', 'sırtlığı yatan oturak',
    'arka sıra', 'sinema yeri', 'deri kaplama iç',
  ],
};
