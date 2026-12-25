import { capInset, drop, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Engine oil', tr: 'Motor yağı' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['oil change', 'oil can', 'lubricant', 'oil warning light'],
    tr: ['yağ değişimi', 'yağdanlık', 'yağ bakımı', 'yağ filtresi', 'yağ lambası'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 9.6],
          [13.8, 9.6],
          [16, 12],
          [20.4, 8.4, 0.4],
          [22, 10.4, 0.4],
          [15.4, 20],
          [5, 20],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [
      'M9.4 9.6V6.4',
      `M${round(6 + capInset(p))} 6H${round(12.8 - capInset(p))}`,
      line(
        [
          [5, 11.4],
          [2 + p.weight / 2, 11.4],
          [2 + p.weight / 2, 15.4],
          [5, 16.6],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    solid: [drop(20.3, 14.6, 1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'oil drum', 'barrel', 'oil barrel', 'crude oil', 'petroleum', 'drum', 'chemical', 'industrial',
    'oil price', 'fuel storage', 'lubricant', 'waste oil', 'car needs oil', 'engine burning oil',
    'low oil level', 'dipstick', '5w30', 'synthetic oil', 'motor oil', 'top up the oil',
    'oil leak under car', 'quick lube', 'lube shop', '10000 km service',
  ],
  tr: [
    'petrol varili', 'varil', 'fıçı', 'yağ bidonu', 'ham petrol', 'akaryakıt deposu',
    'benzin fıçısı', 'kimyasal madde', 'sanayi', 'petrol fiyatı', 'enerji piyasası', 'metal fıçı',
    'atık yağ', 'endüstriyel yağ', 'araba yağ yakıyor', 'motor yağ eksiltiyor',
    'yağ seviyesi düşük', 'yağ çubuğu', 'yağ eksik uyarısı', 'on bin bakımı', 'yağ koy',
    'motordan ses geliyor yağsız', 'sentetik yağ', 'madeni yağ', 'yağ değiştir', 'yağcı',
    'altına yağ damlatıyor', 'hızlı yağ değişim noktası', 'motoru yağla',
  ],
};
