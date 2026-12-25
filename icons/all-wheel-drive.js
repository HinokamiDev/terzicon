import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'All-wheel drive', tr: 'Çekiş sistemi' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['awd', '4wd', 'chassis', 'axle', 'wheel alignment', 'drivetrain'],
    tr: ['dört çeker', 'dört tekerden çekiş', 'şasi', 'aks', 'rot balans', 'önden çekiş'],
  },
};

export function draw(p) {
  return {
    solid: [
      [2, 3],
      [17.6, 3],
      [2, 14],
      [17.6, 14],
    ].map(([x, y]) => path(rect(x, y, 4.4, 7), evenRadius(p, 1.3))),
    lines: ['M6 6.5H18M6 17.5H18', 'M12 6.5V17.5'],
    body: [],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'four wheel drive', 'fwd', 'rwd', 'rear wheel drive', 'front wheel drive', 'drive type',
    'traction system', 'power to all wheels', 'differential', 'driveshaft', 'transfer case',
    'car skeleton seen from above', 'four wheels joined by rods', 'rolling chassis', 'underbody',
    'grip on snow', 'wheel slip control', 'powertrain layout', 'two wheel or four wheel',
  ],
  tr: [
    'çekiş tipi', 'dört teker çeker', 'sürekli dört çeker', 'arkadan itiş', 'çekiş sistemi seçimi',
    'güç dört tekerleğe', 'aktarma organları', 'aktarma sistemi', 'diferansiyel', 'şaft',
    'dört tekerlek ve ortada miller', 'alttan görünen araç iskeleti', 'tekerleri bağlayan çubuklar',
    'arabanın alt yapısı', 'yürüyen sistem', 'karda patinaj yapmayan', 'kaygan zeminde tutunma',
    'çamurdan çıkaran sistem', 'transfer kutusu', 'kilitli diferansiyel', 'ön düzen ayarı',
    'tekerlek hizalama', 'platform yapısı', 'iki teker mi dört teker mi', 'çeker türü',
  ],
};
