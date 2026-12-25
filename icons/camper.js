import { capInset, evenRadius, path, rect, round, wheels } from '#draw';

export const about = {
  name: { en: 'Camper', tr: 'Karavan' },
  topic: 'Travel',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['caravan', 'trailer home', 'motorhome', 'road trip'],
    tr: ['çekme karavan', 'karavan tatili', 'gezgin evi'],
  },
};

export function draw(p) {
  const wheel = wheels(p, [[10, 18.4]], 3.4);
  return {
    body: [
      path(
        [
          [2, 4.2, { radius: 5 }],
          [18.6, 4.2, 1],
          [18.6, 18, 0.6],
          [2, 18, 0.6],
        ],
        evenRadius(p, 2.6),
      ),
    ],
    gap: wheel.gap,
    lines: [...wheel.lines, `M18 ${round(18 - p.weight / 2)}H${round(22 - capInset(p))}`],
    dots: [path(rect(5.6, 7.8, 9.4, 4.4, 0.6), evenRadius(p, 1.4))],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'caravan', 'camper', 'rv', 'travel trailer', 'motorhome', 'camping', 'road trip',
    'caravan park', 'mobile home', 'camper rental', 'vanlife', 'holiday trailer',
    'sleep in the car', 'house on wheels', 'live on the road', 'tow behind the car',
    'bed and kitchen inside vehicle', 'campervan', 'airstream', 'tow a trailer home',
    'holiday park', 'pitch for caravans', 'overnight parking', 'fifth wheel',
  ],
  tr: [
    'karavan', 'çekme karavan', 'kamp arabası', 'karavan tatili', 'tekerlekli ev', 'kamp',
    'yolda yaşam', 'karavan parkı', 'karavan kiralama', 'seyyar ev', 'motokaravan',
    'doğada konaklama', 'yol gezisi', 'tatil römorku', 'göçebe hayat', 'otel parası vermeyelim',
    'içinde yatılan araba', 'arabanın arkasına takılan ev', 'tekerlekli oda',
    'yatağı mutfağı olan araç', 'kampır', 'karvan', 'moto karavan', 'karavancılar',
    'karavan kamp yeri', 'doğada uyanmak', 'emekli olunca gezmek', 'minibüsten karavan',
    'kampçılar için araç', 'karavanla türkiye turu',
  ],
};
