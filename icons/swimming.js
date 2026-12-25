import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Swimming', tr: 'Yüzme' },
  topic: 'Games and culture',
  sectors: ['books', 'travel', 'health'],
  words: {
    en: ['swim', 'swimmer', 'pool lanes', 'swimming class'],
    tr: ['havuzda yüz', 'yüzme kursu', 'kulaç', 'yüzücü'],
  },
  aliases: { sfSymbols: ['figure.pool.swim'] },
};

export function draw(p) {
  return {
    solid: [circle(18, 9.6, 2.5)],
    lines: [
      line(
        [
          [4, 12.4],
          [10.6, 9],
          [7.6, 5.2],
          [13.4 - capInset(p) * 0.4, 3.4],
        ],
        evenRadius(p, 0.8),
      ),
      ...[15.8, 20.1].map((y) =>
        `M${round(2.3 + capInset(p))} ${y}C4 14.8 6 14.8 8 ${y}S10 17.6 12 ${y}S14 14.8 16 ${y}S18.6 17.4 ${round(21.7 - capInset(p))} ${y}`
          .replaceAll('14.8', round(y - 1.3))
          .replaceAll('17.6', round(y + 1))
          .replaceAll('17.4', round(y + 1)),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'swim lessons', 'learn to swim', 'freestyle', 'breaststroke', 'backstroke', 'butterfly stroke',
    'head and arm in water', 'person in waves', 'swim team', 'swim laps', 'can we swim here',
    'swim session times', 'water sports', 'swimming race', 'kids swim school', 'go for a dip',
    'bathing allowed', 'front crawl', 'aquatics', 'swim training', 'open water swim',
  ],
  tr: [
    'yüzmek', 'yüzme dersi', 'yüzme havuzu kulvarı', 'suda kafa ve kol', 'dalgalarda yüzen adam',
    'serbest stil', 'kurbağalama', 'yüzme öğrenmek', 'yüzme takımı', 'denize girmek',
    'suya girilir mi', 'yüzme seansı', 'kulaç atmak', 'yüzme sporu', 'yüzme yarışı',
    'çocuk yüzme okulu', 'su sporları', 'havuz seans saatleri', 'yüzme biliyor musun',
    'cankurtaranlı yüzme alanı', 'kapalı havuzda antrenman', 'sırtüstü', 'kelebek stili',
    'tur atmak suda', 'yüzme antrenmanı',
  ],
};
