import { capInset, evenRadius, line, path, rect, wheels } from '#draw';

export const about = {
  name: { en: 'Moped', tr: 'Moped' },
  topic: 'Orders and delivery',
  sectors: ['logistics', 'travel', 'food'],
  words: {
    en: ['scooter', 'delivery scooter', 'food delivery'],
    tr: ['paket kurye', 'motokurye', 'kutulu motor', 'sıcak teslimat'],
  },
};

export function draw(p) {
  return {
    ...wheels(
      p,
      [
        [5.6, 18.6],
        [18.4, 18.6],
      ],
      3.4,
    ),
    body: [path(rect(2, 4, 8, 7.6), evenRadius(p, 1.4))],
    lines: [
      ...wheels(
        p,
        [
          [5.6, 18.6],
          [18.4, 18.6],
        ],
        3.4,
      ).lines,
      line(
        [
          [13.6 + capInset(p) * 0.4, 5],
          [16.4, 5],
          [18.2, 14.8],
        ],
        evenRadius(p, 0.6),
      ),
    ],
    solid: [
      path(
        [
          [2.6, 13],
          [11.4, 13],
          [12.4, 16.4, 0.4],
          [15, 16.4, 0.4],
          [16.4, 11.4, 0.3],
          [18.4, 13.4, 0.3],
          [16, 18.8],
          [10.2, 18.8, 0.4],
          [8.8, 15.2],
          [2.6, 15.2],
        ],
        evenRadius(p, 1),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'motor scooter', 'motorbike', 'courier bike', 'delivery rider', 'two wheeler', 'city ride',
    'food delivery', 'vehicle', 'scooter rental', 'ride', 'transport', 'motorcycle', 'city commute',
    'electric scooter', 'vespa', 'where is my food rider', 'pizza delivery bike',
    'bike with a box behind', 'step through motorbike', 'small engine bike', '50cc',
    'send documents by bike', 'beat the traffic', 'hire a scooter', 'we deliver by bike',
    'now hiring riders',
  ],
  tr: [
    'moped', 'skuter', 'motorlu bisiklet', 'küçük motosiklet', 'kurye motoru', 'motorlu kurye',
    'paket servis motoru', 'şehir içi motor', 'scooter', 'iki tekerlek', 'motor kiralama',
    'yemek teslimatı', 'mobilet', 'pratik ulaşım', 'motor', 'iki teker', 'motosiklet kiralama',
    'şehir içi ulaşım', 'trafikte pratik', 'a2 ehliyet', 'iki tekerlekli taşıt',
    'elektrikli skuter', 'yemeğim nerede kaldı', 'kapıya yemek getiren motor',
    'arkasında kutusu olan motor', 'ayakları öne koyup binilen motor', 'iskuter',
    'motorsiklet kurye', 'moto kurye çağır', 'evrakı motorla yolla', 'trafiğe takılmadan gideyim',
    'adrese paket servis', 'kurye arıyoruz', 'elli cc motor', 'vitessiz motor', 'pizzacının motoru',
  ],
};
