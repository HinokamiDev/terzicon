import { circle, evenRadius, line, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Motorcycle', tr: 'Motosiklet' },
  topic: 'Travel',
  sectors: ['travel', 'food'],
  words: {
    en: ['motorbike', 'moto courier', 'scooter delivery'],
    tr: ['motor', 'motorlu kurye', 'moto kurye', 'mobilet'],
  },
};

export function draw(p) {
  const r = round(4 - p.weight / 2);
  return {
    lines: [
      circle(6, 17, r),
      circle(18, 17, r),
      line(
        [
          [12.6, 4.4],
          [15, 4.4],
          [18, 17],
        ],
        noRadius(p),
      ),
      'M6 17H11.4L15.6 9.6',
    ],
    solid: [
      path(
        [
          [2.6, 9],
          [8.6, 9.4, 0.3],
          [11, 7.4, 0.6],
          [15, 7.4, 0.3],
          [15.8, 10.4, 0.3],
          [12.4, 14, 0.6],
          [8.8, 14, 0.6],
          [6.6, 11.6, 0.6],
          [3.6, 11.6],
        ],
        evenRadius(p, 1.2),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'courier on a bike', 'food is on its way', 'beat the traffic', 'helmet', 'motor scooter',
    'electric scooter ride', 'bike with an engine', 'motorcycle parts', 'road trip on two wheels',
    'express courier', 'delivery rider', 'motorbike', 'motorcycle', 'biker', 'motorcycle courier',
    'two wheeler', 'ride a motorcycle', 'motorbike parking', 'moto', 'motorcycle license',
    'dirt bike', 'bike', 'racing bike', 'sport bike', 'two wheels', 'superbike', 'riding',
    'motorcycle insurance', 'motorsport', 'ride',
  ],
  tr: [
    'kurye nerede', 'yemeğim motorla geliyor', 'siparişim yolda motorda', 'trafiğe takılmamak',
    'hızlı teslimat motoru', 'kask', 'elektrikli motor', 'motor yedek parça',
    'egzozlu iki tekerlekli', 'chopper', 'motorbisiklet', 'getirsin motorlu', 'motorla gezi',
    'motosiklet', 'motor', 'motorsiklet', 'scooter', 'motorlu iki teker', 'motosikletli kurye',
    'motorcu', 'motor ehliyeti', 'motosiklet park yeri', 'iki tekerli taşıt', 'mobilet',
    'şehir içi motor', 'motor sürmek', 'kaskla binilen', 'moped', 'yarış motoru', 'iki tekerlekli',
    'motor kullanmak', 'motor kiralama', 'motosiklet ehliyeti', 'motor servisi', 'yarış',
    'motor sigortası', 'sürat motoru', 'motosikletim',
  ],
};
