import { circle, path, rect, smallCar } from '#draw';

export const about = {
  name: { en: 'Driver license', tr: 'Ehliyet' },
  topic: 'Vehicles',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['driver’s licence', 'driving license', 'driving licence'],
    tr: ['sürücü belgesi', 'sürücü ehliyeti', 'b sınıfı ehliyet'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4.4, 20, 15.2), p)],
    dots: [
      circle(7.6, 9.8, 1.8),
      'M4.6 16C4.6 13.9 5.9 12.8 7.6 12.8S10.6 13.9 10.6 16z',
      smallCar(p, 12.4, 8.4, 0.4, { windshield: p.simple ? 0 : 6.4 }),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'license required', 'upload your license', 'license for at least one year', 'card with a car',
    'international driving permit', 'class b license', 'new driver', 'show your license',
    'license number', 'lost my license', 'driving test passed', 'license photo',
  ],
  tr: [
    'ehliyetim yeni', 'en az bir yıllık ehliyet', 'ehliyet yükle', 'ehliyet fotoğrafı',
    'ehliyet lazım mı', 'kaç yıllık ehliyet', 'ehliyetini göster', 'uluslararası ehliyet',
    'ehliyet yenileme', 'ehliyetimi kaybettim', 'sürücü kursu', 'ehliyet sınıfı', 'arabalı kart',
    'gerekli belge ehliyet',
  ],
};
