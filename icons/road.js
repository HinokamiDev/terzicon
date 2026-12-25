import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Road', tr: 'Yol' },
  topic: 'Vehicles',
  sectors: ['automotive', 'logistics', 'travel'],
  words: {
    en: ['highway', 'street', 'motorway', 'lane'],
    tr: ['otoyol', 'karayolu', 'cadde', 'asfalt'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const h = p.weight / 2;
  const top = round(2 + c);
  const end = round(22 - c);
  return {
    linesDefault: [
      `M9.4 ${top}L${round(2.2 + h)} ${end}M14.6 ${top}L${round(21.8 - h)} ${end}`,
      `M12 6.4V8.4M12 12V14.6M12 18.4V${end}`,
    ],
    selected: {
      body: [
        path(
          [
            [8.2, 2],
            [15.8, 2],
            [22, 22],
            [2, 22],
          ],
          evenRadius(p, 1),
        ),
      ],
      details: ['M12 5.6V7.8M12 11.6V14.6M12 18.4V23'],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'roadway', 'journey', 'road trip', 'asphalt', 'freeway', 'open road', 'drive on the highway',
    'long drive', 'road conditions', 'road ahead', 'tarmac', 'two lane road', 'on the road',
    'toll road', 'intercity', 'dashed white line', 'straight road', 'road works', 'expressway',
    'interstate', 'lanes', 'ring road', 'route',
  ],
  tr: [
    'sokak', 'şeritli yol', 'yolculuk', 'uzun yol', 'yol durumu', 'arazi yolu', 'yola çık',
    'trafik yolu', 'yol çizgisi', 'şehirler arası', 'çift şeritli yol', 'yoldayım', 'paralı yol',
    'yol yapımı', 'kesik çizgi', 'şerit takip', 'araba yolu', 'düz yol', 'yol kapalı mı',
    'önümüzdeki yol', 'otoban', 'anayol', 'şehirler arası yol', 'çevre yolu', 'hızlı yol',
    'köprü ve otoyol',
  ],
};
