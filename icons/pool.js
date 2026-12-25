import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Pool', tr: 'Havuz' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['swimming pool', 'swim', 'hotel with pool', 'pool ladder'],
    tr: ['yüzme havuzu', 'yüzme', 'havuzlu otel', 'havuz merdiveni', 'deniz'],
  },
};

export function draw(p) {
  const a = round(2 + capInset(p));
  const b = round(22 - capInset(p));
  const dl = (y) =>
    `M${a} ${y}C4 ${y} 4 ${y + 1.6} 6 ${y + 1.6}S8 ${y} 10 ${y}S12 ${y + 1.6} 14 ${y + 1.6}S16 ${y} 18 ${y}S20 ${y + 1.6} ${b} ${y + 1.6}`;
  return {
    lines: [
      dl(19),
      'M7.4 15.6V5.4A2.4 2.4 0 0 1 12.2 5.4',
      'M15 15.6V5.4A2.4 2.4 0 0 1 19.8 5.4',
      'M7.4 11.6H15',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'does it have a pool', 'want to swim', 'cool off', 'indoor pool', 'outdoor pool', 'heated pool',
    'kids pool', 'infinity pool', 'water park', 'poolside', 'private pool', 'swimming lessons',
    'swimwear', 'swimsuit', 'waves and a ladder', 'ladder into water', 'dive in', 'hotel amenities',
    'lap pool', 'swimming', 'beach',
  ],
  tr: [
    'yüzmek istiyorum', 'otelde havuz var mı', 'serinlemek istiyorum', 'çocuk havuzu',
    'kapalı havuz', 'açık havuz', 'ısıtmalı havuz', 'sonsuzluk havuzu', 'aquapark', 'su parkı',
    'kaydıraklı havuz', 'suya atlamak', 'suya girilen yer', 'dalgalı su ve merdiven',
    'su dalgaları', 'mayo', 'bikini', 'deniz gözlüğü', 'yüzme kursu', 'yüzme dersi',
    'villa havuzlu', 'havuz kenarı', 'havuz başı', 'otel olanakları', 'havuz saatleri', 'plaj',
  ],
};
