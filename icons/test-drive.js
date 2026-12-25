import { circle, line, path } from '#draw';

export const about = {
  name: { en: 'Test drive', tr: 'Test sürüşü' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['steering wheel', 'drive', 'driving', 'book a test drive'],
    tr: ['direksiyon', 'sürüş', 'test sürüş'],
  },
  aliases: { sfSymbols: ['steeringwheel'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const [left, right] = [2 + half, 22 - half];
  if (p.squareHub) {
    return {
      body: [
        path(
          [
            [7.4, 9.4, 0],
            [16.6, 9.4, 0],
            [14.6, 15, 0.7],
            [9.4, 15, 0.7],
          ],
          p,
        ),
      ],
      lines: [circle(12, 12, 10 - half), `M${left} ${9.4 + half}H${right}`, `M12 14.6V${right}`],
      selected: {
        body: [circle(12, 12, 10)],
        lines: null,
        details: [
          line(
            [
              [5, 9.4],
              [19, 9.4],
            ],
            p,
          ),
          line(
            [
              [7.4, 9.4, 0],
              [9.4, 15.2, 0.7],
              [14.6, 15.2, 0.7],
              [16.6, 9.4, 0],
            ],
            p,
          ),
          'M12 15.2V19.2',
        ],
      },
    };
  }
  return {
    body: [circle(12, 12, 3.75)],
    lines: [circle(12, 12, 10 - half), `M${left} 12H8.6M15.4 12H${right}`, `M12 15.4V${right}`],
    selected: {
      body: [circle(12, 12, 10)],
      lines: null,
      details: [circle(12, 12, 3.5), 'M5 12H8.5M15.5 12H19M12 15.5V19'],
    },
  };
}

export const options = { accent: 'rest', tintOutline: (shape) => [shape.lines[0]] };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'test drive', 'steering wheel', 'drive', 'driving', 'book a test drive', 'driver', 'wheel',
    'driving experience', 'try the car', 'take a drive', 'motoring', 'helm', 'try before you buy',
    'take it for a spin', 'get behind the wheel', 'round thing you steer with',
    'request a test drive', 'car wheel you hold', 'test the car', 'chauffeur', 'feel the road',
    'see how it drives', 'road test', 'steer',
  ],
  tr: [
    'test sürüşü', 'direksiyon', 'direksiyon simidi', 'sürüş', 'deneme sürüşü',
    'arabayı denemek istiyorum', 'test sürüşü randevusu al', 'araç kullanma', 'sürücü', 'sürmek',
    'direksiyona geç', 'sürüş deneyimi', 'aracı dene', 'yuvarlak direksiyon', 'şoför',
    'önce bir deneyeyim', 'almadan önce kullanmak istiyorum', 'arabayı bir tur atayım',
    'elde tutulan yuvarlak', 'arabayı yöneten tekerlek', 'volan', 'tekerleği çevir',
    'yola çıkmayı dene', 'sürerek karar ver', 'direksiyon başı', 'araba nasıl gidiyor görelim',
    'denemek için gün al', 'simit şeklinde kumanda', 'arabayı deneme fırsatı', 'bir tur sür',
    'otomobili yerinde dene',
  ],
};
