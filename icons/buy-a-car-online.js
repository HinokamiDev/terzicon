import { evenRadius, noRadius, path, rect, smallCar } from '#draw';

export const about = {
  name: { en: 'Buy a car online', tr: 'Online araç siparişi' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['order a car', 'reserve online', 'digital showroom', 'car app'],
    tr: ['telefondan araba al', 'araç rezervasyonu', 'internetten araba', 'dijital bayi'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2.4, 2, 12.6, 20), evenRadius(p, 2.6))],
    gap: [path(rect(7.8, 9.4, 20, 14.4), noRadius(p))],
    solid: [smallCar(p, 9.4, 10.6, 0.63, { windshield: 6.6, even: true })],
    details: p.simple ? null : ['M7.2 5.6H10.2'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'online car order', 'buy a vehicle online', 'car on a phone screen', 'order from your phone',
    'online showroom', 'configure and order', 'preorder a car', 'reserve your car',
    'pay a deposit online', 'shop cars online', 'digital dealership', 'car buying app',
    'buy without visiting a dealer', 'click to buy', 'virtual showroom', 'order a new vehicle',
    'track my car order', 'remote car purchase', 'web car sales',
  ],
  tr: [
    'internetten araç siparişi', 'online araba satın al', 'çevrim içi araç satışı',
    'telefon ekranında araba', 'ekrandan araba seç', 'evden araba almak', 'bayiye gitmeden al',
    'arabanı kendin yapılandır', 'renk ve paket seç sipariş ver', 'ön sipariş', 'kapora ile ayırt',
    'hemen rezerve et', 'online satış kanalı', 'mobil uygulamadan araç', 'dijital showroom',
    'sanal mağazadan araba', 'yeni araç sipariş et', 'siparişimi takip et araç', 'araba uygulaması',
    'araç teslim tarihi öğren', 'tıkla araba al', 'satın alma online', 'uzaktan araç alımı',
    'internet üzerinden bayi', 'aracını ayır',
  ],
};
