import { evenRadius, line, maxRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Charging station', tr: 'Şarj istasyonu' },
  hint: { en: 'The place to charge.', tr: 'Şarj edilen yer.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['ev charging', 'fast charging', 'charging time', 'charge point'],
    tr: ['hızlı şarj', 'elektrikli araç şarjı'],
  },
  aliases: { sfSymbols: ['ev.charger'], lucide: ['ev-charger', 'charging-pile'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [3, 2],
          [14, 2],
          [14, 22, 0],
          [3, 22, 0],
        ],
        p,
      ),
    ],
    dots: ['M9.4 6L5.9 12.1H8.3L7.5 17L11.2 10.7H8.7z'],
    lines: [
      line(
        [
          [14, 12.4],
          [17, 12.4, { radius: 1.6 }],
          [17, 18.4, { radius: 1.6 }],
          [round(22 - half), 18.4, { radius: 1.6 }],
          [round(22 - half), 8.6, 0.5],
          [17.8, 4.6],
        ],
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  post: {
    name: { en: 'Charging station, post', tr: 'Şarj istasyonu, istasyon' },
    words: { en: ['charging post'], tr: ['şarj direği'] },
    draw,
  },
  plug: {
    name: { en: 'Charging station, plug', tr: 'Şarj istasyonu, fiş' },
    words: { en: ['home charger'], tr: ['duvar şarj cihazı', 'ev tipi şarj', 'wallbox'] },
    draw: (p) => ({
      body: [path(rect(2, 2, 11, 12.4), maxRadius(p, 2.2))],
      dots: ['M8.6 4.4L5.2 8.9H7.2L6.5 12L9.9 7.6H7.9z'],
      lines: [
        line(
          [
            [7.5, 14.4],
            [7.5, 21],
            [18.4, 21],
            [18.4, 13],
          ],
          { ...p, corners: null, radius: p.radius ? 3.4 : 0 },
        ),
      ],
      solid: [
        path(rect(15.2, 7.8, 6.4, 5.8), evenRadius(p, 1.4)),
        'M16.2 4.4h1.6v3.8h-1.6zM19 4.4h1.6v3.8h-1.6z',
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'charging station', 'charge point', 'ev charger', 'fast charging', 'ev charging',
    'charging point', 'charger', 'charging time', 'wallbox', 'dc charging', 'where to charge',
    'plug in station', 'supercharging point', 'running low on charge', 'nearest charger',
    'plug the car in', 'how long to charge', 'top up the battery', 'home charger install',
    'electric pump', 'charging post', 'rapid charger', 'where can i charge', 'car park charger',
    'charge my car',
  ],
  tr: [
    'şarj istasyonu', 'şarj noktası', 'hızlı şarj', 'arabayı şarj et', 'şarj ünitesi',
    'elektrikli araç şarjı', 'nerede şarj ederim', 'şarj süresi', 'şarj cihazı direği', 'dc şarj',
    'ac şarj', 'fişli pompa', 'evde şarj', 'şarj soketi', 'şarjım bitiyor nerede dolar',
    'yolda şarj bulur muyum', 'en yakın priz', 'arabayı fişe tak', 'kaç dakikada dolar',
    'elektrik dolum yeri', 'garaja kurulan cihaz', 'arabaya elektrik ver', 'otoparkta şarj var mı',
    'duvar tipi şarj', 'elektrikli araç dolumu', 'elektrik pompası', 'hızlı dolum', 'soket tipi',
    'araç dolum noktası', 'kablolu direk',
  ],
};
