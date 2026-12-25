import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Energy rating', tr: 'Enerji sınıfı' },
  topic: 'Fuel and energy',
  sectors: ['electronics', 'home'],
  words: {
    en: ['energy label', 'efficiency class', 'energy class'],
    tr: ['enerji etiketi', 'a sınıfı', 'tüketim sınıfı'],
  },
};

export function draw(p) {
  return {
    solid: [
      [2.6, 9.4],
      [10, 14.6],
      [17.4, 20],
    ].map(([y, b]) =>
      path(
        [
          [2, y],
          [b - 1.6, y],
          [b + 0.4 < 22 ? b + 0.4 : 22, y + 2.2],
          [b - 1.6, y + 4.4],
          [2, y + 4.4],
        ],
        evenRadius(p, 0.8),
      ),
    ),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'energy efficiency', 'efficiency rating', 'how much power it uses', 'will it raise my bill',
    'low consumption', 'power saving', 'a plus plus', 'letter grade for energy',
    'colored arrow bars', 'green to red scale', 'annual consumption', 'kwh per year',
    'kilowatt hours', 'energy certificate', 'epc', 'energy performance', 'eco rating',
    'power consumption', 'efficient appliance', 'product fiche', 'energy score',
  ],
  tr: [
    'enerji verimliliği', 'enerji derecesi', 'çok yakar mı', 'elektrik faturası kabarır mı',
    'ne kadar elektrik harcıyor', 'az elektrik tüketen', 'tasarruflu cihaz', 'a artı artı',
    'g sınıfı', 'harf sınıfı', 'renkli basamaklar', 'yeşilden kırmızıya çubuklar',
    'ok şeklinde kademeler', 'verimlilik notu', 'yıllık tüketim', 'kilovat saat', 'enerji karnesi',
    'bina enerji kimliği', 'enerji kimlik belgesi', 'çevre dostu ürün notu', 'tüketim değeri',
    'verimlilik seviyesi', 'sınıfı ne bunun', 'enerji bilgisi', 'ürün bilgi fişi',
  ],
};
