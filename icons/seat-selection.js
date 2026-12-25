import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Seat selection', tr: 'Koltuk seçimi' },
  topic: 'Games and culture',
  sectors: ['books', 'travel'],
  words: {
    en: ['choose seat', 'seating plan', 'seat map'],
    tr: ['yer seç', 'salon planı', 'oturma düzeni', 'sahne ve koltuklar'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const seat = (x, y) => path(rect(x, y, 5.8, 5.8), evenRadius(p, 1.6));
  return {
    body: [seat(2, 8.6), seat(9.1, 8.6), seat(16.2, 8.6), seat(2, 16.2), seat(16.2, 16.2)],
    solid: [seat(9.1, 16.2)],
    lines: [
      `M${round(3.4 + c)} 5C8.6 ${round(1.2 + p.weight / 2)} 15.4 ${round(1.2 + p.weight / 2)} ${round(20.6 - c)} 5`,
    ],
    selected: {
      body: null,
      solid: [
        seat(2, 8.6),
        seat(9.1, 8.6),
        seat(16.2, 8.6),
        seat(2, 16.2),
        seat(9.1, 16.2),
        seat(16.2, 16.2),
      ],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'select seats', 'pick my seat', 'where will i sit', 'available seats', 'taken seats',
    'row and number', 'window or aisle', 'airplane seat choice', 'bus seat layout', 'cinema seats',
    'theater seating', 'concert seat plan', 'stadium section', 'venue map', 'floor plan of hall',
    'reserve a spot', 'two seats together', 'front row', 'seat grid', 'numbered tickets',
    'choose your place',
  ],
  tr: [
    'koltuk seç', 'koltuğumu seçeyim', 'nereye oturacağım', 'yerimi ayırt', 'boş koltuklar',
    'dolu koltuklar', 'hangi sıra', 'sıra ve numara', 'cam kenarı seç', 'koridor tarafı',
    'uçakta yer seçimi', 'otobüs koltuk şeması', 'sinema salonu yerleri', 'tiyatroda yer',
    'konser oturma planı', 'stadyum tribün seçimi', 'blok seçimi', 'salon krokisi',
    'numaralı bilet', 'önden yer istiyorum', 'yan yana iki yer', 'küçük koltuk kareleri',
    'perde ve sıralar', 'yerleşim planı', 'koltuk haritası',
  ],
};
