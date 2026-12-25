import { path, round } from '#draw';

export const about = {
  name: { en: 'Battery range', tr: 'Menzil' },
  hint: { en: 'The distance on one charge.', tr: 'Tek şarjla gidilen yol.' },
  topic: 'Fuel and energy',
  sectors: ['automotive'],
  words: {
    en: ['range', 'charge', 'charging', 'driving range'],
    tr: ['elektrikli', 'şarj', 'elektrikli araç'],
  },
};

export function draw(p) {
  const tip = round(22 - p.weight * 0.75);
  const back = round(18.6 - p.weight * 0.2);
  return {
    body: [
      path(
        [
          [2, 2.5],
          [19, 2.5],
          [19, 5.4, 0],
          [22, 5.4, 0.5],
          [22, 9.6, 0.5],
          [19, 9.6, 0],
          [19, 12.5],
          [2, 12.5],
        ],
        p,
      ),
    ],
    dots: p.simple ? null : ['M11.6 4L6.5 8.3h3.3L9.4 11l5.1-4.3h-3.3z'],
    lines: [`M${p.roundCaps ? 3 : 2} 18H${tip}M${back} 15L${tip} 18L${back} 21`],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'range', 'driving range', 'electric range', 'range per charge', 'how far it goes',
    'mileage per charge', 'battery range', 'distance on one charge', 'remaining range',
    'kilometres per charge', 'city range', 'cruising range', 'will i make it', 'how many miles',
    'wltp range', 'range anxiety', 'far enough for a trip', 'miles left', 'distance to empty',
    'full charge distance', 'how far can i travel', 'road trip distance', 'long distance capable',
    'from here to there',
  ],
  tr: [
    'menzil', 'sürüş menzili', 'elektrikli menzil', 'tek şarjla yol', 'kaç kilometre gider',
    'şarj ne kadar götürür', 'gidilen mesafe', 'toplam menzil', 'şehir içi menzil',
    'batarya menzili', 'bir dolumla yol', 'kalan yol', 'ne kadar uzağa giderim', 'yol mesafesi',
    'erişim mesafesi', 'yolda kalır mıyım', 'istanbul ankara gider mi', 'şarj bitmeden nereye',
    'tam doluyken kaç km', 'uzun yola yeter mi', 'ne kadar gidebilir', 'şarjım yeter mi',
    'wltp değeri', 'bir şarjla kaç kilometre', 'iki nokta arası yol', 'şehirler arası gidebilir mi',
    'yol kapasitesi', 'dolu bataryayla mesafe', 'yarı yolda bırakır mı',
    'gidebileceğim en uzak yer', 'varış mesafesi',
  ],
};
