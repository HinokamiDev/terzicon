import { evenRadius, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Plane', tr: 'Uçak' },
  topic: 'Travel',
  sectors: ['logistics', 'travel'],
  words: {
    en: ['airplane', 'flight', 'airport', 'travel', 'abroad'],
    tr: ['uçuş', 'uçak bileti', 'havalimanı', 'seyahat', 'yurt dışı'],
  },
  aliases: { sfSymbols: ['airplane'] },
};

export function draw(p) {
  return {
    body: [
      rotatePath(
        path(
          [
            [9, 4.8, 2.4],
            [12, 1.4, 2.4],
            [15, 4.8, 2.4],
            [15, 8, 0.4],
            [22.6, 13, 0.7],
            [22.6, 17, 0.7],
            [15, 15.2, 0.4],
            [15, 17.6, 0.3],
            [17.8, 19.8, 0.5],
            [17.8, 22.8, 0.5],
            [12, 21.4, 0.4],
            [6.2, 22.8, 0.5],
            [6.2, 19.8, 0.5],
            [9, 17.6, 0.3],
            [9, 15.2, 0.4],
            [1.4, 17, 0.7],
            [1.4, 13, 0.7],
            [9, 8, 0.4],
          ],
          evenRadius(p, 1.2),
        ),
        45,
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cheap flights', 'my flight is delayed', 'check in online', 'where to fly', 'thing with wings',
    'going overseas', 'direct flight', 'departures', 'arrivals', 'search flights', 'airmail',
    'how long is the flight', 'airplane', 'plane', 'flight', 'aeroplane', 'aircraft', 'travel',
    'trip', 'airport', 'airline', 'flight mode', 'air travel', 'book a flight', 'fly',
    'flight ticket', 'airplane mode', 'air freight', 'go abroad',
  ],
  tr: [
    'en ucuz bilet', 'yurt dışına gideceğim', 'uçuşum ne zaman', 'uçağım rötar yaptı',
    'online check in', 'kanatlı araç', 'gökte giden', 'tayyare', 'hava yolu ile', 'uçak ile kargo',
    'nereye uçalım', 'aktarmasız uçuş', 'uçuş ara', 'uçakla kaç saat', 'uçak', 'uçuş',
    'uçak bileti', 'havayolu', 'seyahat', 'havalimanı', 'uçakla', 'tatile gidiyorum',
    'hava yolculuğu', 'uçuş modu', 'yurt dışı', 'kalkış', 'iniş', 'hava kargo', 'bilet al',
    'yolcu uçağı', 'uçmak', 'yolculuk', 'uçak modu', 'havayolu kargo', 'uçağa binmek', 'jet',
  ],
};
