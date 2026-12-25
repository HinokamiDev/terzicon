import { circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Ambulance', tr: 'Ambulans' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['emergency vehicle', 'first aid', 'emergency'],
    tr: ['acil yardım', 'acil durum aracı', 'ilk yardım'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 6],
          [14.6, 6],
          [18, 10.4, 0.5],
          [22, 12.2],
          [22, 18.2, 0.4],
          [2, 18.2, 0.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    gap: [circle(7, 18.2, 4), circle(17, 18.2, 4)],
    lines: [7, 17].map((x) => circle(x, 18.4, round(3 - p.weight / 2))),
    details: ['M8.4 8.6V14.2M5.6 11.4H11.2'],
    solid: [path(rect(8.6, 2.4, 4.6, 2.4), evenRadius(p, 0.9))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'someone collapsed', 'heart attack', 'help right now', 'car accident', 'white van with siren',
    'take me to hospital', '999', 'save a life', 'emergency number', 'medical emergency',
    'patient transfer', 'urgent help', 'ambulance', 'emergency', 'emergency vehicle', 'paramedic',
    'rescue', 'ems', 'call an ambulance', 'medical transport', 'first responder', 'urgent care',
    '911', 'emergency services',
  ],
  tr: [
    'biri bayıldı', 'kalp krizi geçiriyor', 'hemen yardım edin', 'acil durum', 'trafik kazası',
    'hızır acil', 'siren çalan beyaz araç', 'hastaneye götürün', 'imdat', 'acil hat',
    'evden hasta alma', 'hayat kurtar', 'ölüm kalım', 'hayati tehlike', 'ambulans', 'cankurtaran',
    'acil yardım', 'acil durum aracı', 'acil çağrı', '112', 'hasta nakil', 'ambulans çağır',
    'yardım lazım', 'sağlık ekibi', 'ilk yardım aracı', 'sirenli araç', 'acil sağlık', 'kaza oldu',
    'hastaneye yetiştirmek', 'siren',
  ],
};
