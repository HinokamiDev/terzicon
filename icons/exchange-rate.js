import { circle, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Exchange rate', tr: 'Döviz kuru' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['currency rate', 'foreign exchange rate', 'forex', 'fx rate'],
    tr: ['kur', 'döviz', 'dolar kuru', 'parite'],
  },
};

/** Two coins above a line that climbs. */
export function draw(p) {
  const half = p.weight / 2;
  const tip = round(22 - half);
  const r = round(4.7 - half);
  const x = 13.4;
  const away = round(Math.sqrt(1 - 0.42 ** 2) * r);
  return {
    body: [circle(6.7, 6.7, 4.7)],
    dots: ['M5.8 5.1H7.6V8.3H5.8z'],
    lines: [
      `M${round(x - 0.42 * r)} ${round(6.7 - away)}A${r} ${r} 0 1 1 ${round(x - 0.42 * r)} ${round(6.7 + away)}`,
      line(
        [
          [2 + half, 21],
          [8, 16],
          [12.4, 19.2],
          [tip - 0.4, 13],
        ],
        noRadius(p),
      ),
      line(
        [
          [tip - 4.4, 12.6],
          [tip, 12.6],
          [tip, 17],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'exchange rate', 'currency rate', 'forex', 'dollar rate today', 'rate of the day',
    'currency chart', 'rates are up', 'buy and sell rate', 'foreign currency price', 'euro rate',
    'exchange rate history', 'coins and rising line', 'live rates', 'currency trading', 'parity',
    'fx rates', 'what is my money worth', 'how many euros per dollar', 'bureau de change board',
    'forex market chart', 'currency went up', 'conversion rate for money',
    'best time to exchange money', 'mid market rate', 'usd to eur', 'todays currency prices',
    'pound to dollar', 'devaluation',
  ],
  tr: [
    'döviz kuru', 'kur', 'dolar kaç lira', 'euro kaç para', 'bugünkü kur', 'döviz fiyatı',
    'dolar yükseldi', 'dolar düştü mü', 'alış satış kuru', 'canlı döviz', 'kur grafiği', 'parite',
    'merkez bankası kuru', 'kur farkı', 'döviz piyasası', 'dolar ne kadar oldu', 'serbest piyasa',
    'dolar uçmuş', 'param eridi', 'dolar endeksi', 'çapraz kur', 'efektif satış',
    'döviz bürosu tabelası', 'sarraftaki yazan fiyat', 'euro dolar grafiği', 'kuru takip et',
    'günün kurları', 'dolar bozdursam mı', 'exchange kuru', 'dövizin bugünkü hali',
  ],
};
