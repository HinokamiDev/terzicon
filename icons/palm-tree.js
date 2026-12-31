import { capInset, ellipse, round } from '#draw';

export const about = {
  name: { en: 'Palm tree', tr: 'Palmiye' },
  topic: 'Weather and nature',
  sectors: ['travel', 'home'],
  words: {
    en: ['palm', 'tropical tree', 'coconut palm', 'date palm'],
    tr: ['palmiye ağacı', 'hurma ağacı', 'tropik ağaç', 'hindistan cevizi ağacı'],
  },
};

/** Fronds hang from one crown over a leaning trunk. */
export function draw(p) {
  const y = round(22 - p.weight / 2);
  // Small drawings have four wide fronds that stand apart, larger ones have five.
  const fronds = p.simple
    ? [
        'M13 10.2C9 8.8 5.4 9.6 2.4 12.8L2 12.6C3.8 6.4 9 5 13.2 8.2z',
        'M12 10C10.8 6.6 8.6 4 5.8 2.4L6 2C10.6 2 13.4 5 13.8 9.6z',
        'M12.4 9.6C13.4 5 16.4 2.2 20.8 2.6L21 3C18 4.4 15.8 6.6 14.4 10z',
        'M12.8 8.2C17 5.4 21.4 7.8 22 14L21.6 14.2C19.6 10.8 17 9.2 13 10.2z',
        ellipse(1.8, 1.4, 0, 13.2, 9),
      ]
    : [
        'M13 8.6C9.4 8.8 5.6 9 2.2 10.4L2 10.2C5.4 5.6 9.8 5.4 13 8.6z',
        'M13 8.6C10.2 10.8 7.6 13 5.5 15.8L5.2 15.8C5.4 11.2 8.6 8.4 13 8.6z',
        'M13 8.6C11 6 8.8 4 6.5 2.4L6.6 2.1C10.4 2.4 12.8 5 13 8.6z',
        'M13 8.6C14 4.8 17 2.6 20.8 3.3L20.9 3.6C18 4.6 15.4 6.2 13 8.6z',
        'M13 8.6C17.4 6.6 21 8.6 22 13.2L21.8 13.3C19.4 10.8 16.4 9.4 13 8.6z',
        ellipse(1.4, 1.4, 0, 13, 8.8),
      ];
  return {
    solid: fronds,
    lines: [
      `M13 9C13.6 13.4 12.8 17.6 10.6 ${y}`,
      `M${round(4 + capInset(p))} ${y}H${round(18.4 - capInset(p))}`,
    ],
    // Filled, the ground becomes a mound of sand.
    selected: {
      body: ['M3 22C4.4 19 7.4 17.6 11.2 17.6C15 17.6 18 19 19.4 22z'],
      lines: ['M13 9C13.5 12.4 13.1 15.6 12 18.6'],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tropical', 'tropics', 'exotic', 'resort', 'summer vacation', 'beach holiday', 'seaside',
    'warm destination', 'island getaway', 'time off', 'all inclusive', 'honeymoon', 'california',
    'leaning palm', 'tree with long leaves', 'oasis', 'caribbean', 'beach tree', 'vacation mode',
    'on holiday', 'summer trip', 'leaves at the top', 'hawaii vibes', 'out of office',
    'los angeles',
  ],
  tr: [
    'palmiyeler', 'tropik', 'tropikal', 'tatil köyü', 'yaz tatili', 'yazlık', 'sahil tatili',
    'deniz kum güneş', 'tatile çıkmak', 'otel tatili', 'her şey dahil', 'egzotik', 'sıcak iklim',
    'balayı', 'güney sahilleri', 'uzun yapraklı ağaç', 'vaha', 'antalya', 'sahildeki ağaç',
    'yaprakları tepede ağaç', 'tatil', 'plaj kenarındaki ağaç', 'upuzun gövdeli ağaç', 'sıcak ülke',
    'kaliforniya', 'tatilde modu', 'bodrum', 'izinliyim', 'hurma veren ağaç',
  ],
};
