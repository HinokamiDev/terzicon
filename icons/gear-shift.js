import { circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Gear shift', tr: 'Vites' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['gearbox', 'transmission', 'manual', 'stick shift'],
    tr: ['manuel vites', 'düz vites', 'şanzıman', 'vites kolu'],
  },
};

export function draw(p) {
  return {
    body: [
      [5, 4.6],
      [12, 4.6],
      [19, 4.6],
      [5, 19.4],
      [12, 19.4],
    ].map(([x, y]) => circle(x, y, 2.6)),
    lines: [
      'M5 7.2V16.8M12 7.2V16.8',
      line(
        [
          [19, 7.2],
          [19, 12],
          [5, 12],
        ],
        evenRadius(p, 1.6),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'gear stick', 'gear lever', 'gear knob', 'shifter', 'change gear', 'shift pattern', 'h pattern',
    'manual gearbox', 'automatic transmission', 'semi automatic', 'reverse gear', 'neutral',
    'six speed', 'gears grinding', 'wont go into gear', 'transmission type', 'transmission fluid',
    'gear selector',
  ],
  tr: [
    'vites topuzu', 'vites değiştir', 'vites kutusu', 'şanzıman arızası', 'vites geçmiyor',
    'vites atmıyor', 'debriyaj', 'geri vitese tak', 'boşa al', 'birinci vites', 'altı ileri',
    'clutch', 'yarı otomatik', 'otomatik şanzıman', 'düz şanzıman', 'üstünde numaralar yazan kol',
    'çubuklu yol şeması', 'h şeklinde vites düzeni', 'ortadaki kol', 'vites seçimi',
    'şanzıman yağı', 'vites küçült', 'vites büyüt', 'vites türü', 'debriyaj balata',
    'şanzıman bakımı',
  ],
};
