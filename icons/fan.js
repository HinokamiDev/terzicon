import { circle, ground, rotatePath, round } from '#draw';

export const about = {
  name: { en: 'Fan', tr: 'Vantilatör' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['ventilator', 'cooling fan', 'blow air'],
    tr: ['pervane', 'serinlet', 'hava üfle', 'soğutma fanı'],
  },
  aliases: { sfSymbols: ['fan.desk', 'fan'] },
};

export function draw(p) {
  const blades = [0, 120, 240].map((a) =>
    rotatePath('M12 12C9.6 10 9.6 6.6 12 5.4C14.2 6.8 14 9.6 12 12z', a).replace(
      /(-?\d*\.?\d+) (-?\d*\.?\d+)/g,
      (_, x, y) => `${x} ${round(y - 2)}`,
    ),
  );
  return {
    body: [circle(12, 10, 8)],
    dots: blades,
    lines: ['M12 18V21', ground(p, 7, 17)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'electric fan', 'ceiling fan', 'desk fan', 'standing fan', 'spinning blades', 'propeller',
    'im too hot', 'cool down', 'cool air', 'breeze', 'keep cool', 'ventilation', 'airflow',
    'room cooling', 'computer fan', 'fan speed', 'instead of air conditioning', 'summer appliance',
    'exhaust fan', 'cooling',
  ],
  tr: [
    'serinletici', 'hava çok sıcak', 'sıcaktan bunaldım', 'çok sıcakladım', 'oda çok sıcak',
    'dönen kanatlar', 'dönen pervane', 'üç kanatlı pervane', 'rüzgâr yapan alet', 'esinti veren',
    'ayaklı vantilatör', 'tavan vantilatörü', 'masa vantilatörü', 'yazın açılan', 'klima yerine',
    'klima var mı', 'bilgisayar fanı', 'fan sesi', 'fan hızı', 'havalandırma', 'serinlik',
    'hava akımı', 'aspiratör', 'ev aletleri', 'soğutma', 'elektrikli yelpaze',
  ],
};
