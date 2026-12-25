import { drop, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Car wash', tr: 'Araç yıkama' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['wash my car', 'detailing', 'clean car'],
    tr: ['oto yıkama', 'araba yıkama', 'iç dış yıkama', 'oto kuaför'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [6.2, 9.4],
          [17.8, 9.4],
          [19.8, 14.4, 0.3],
          [22, 16.2],
          [22, 20.4],
          [2, 20.4],
          [2, 16.2],
          [4.2, 14.4, 0.3],
        ],
        evenRadius(p, 1.7),
      ),
    ],
    details: ['M4.2 14.6H19.8'],
    solid: [
      path(
        [
          [3.4, 19.4, 0],
          [7, 19.4, 0],
          [7, 22],
          [3.4, 22],
        ],
        evenRadius(p, 0.8),
      ),
      path(
        [
          [17, 19.4, 0],
          [20.6, 19.4, 0],
          [20.6, 22],
          [17, 22],
        ],
        evenRadius(p, 0.8),
      ),
      drop(6.4, 2.4, 0.95),
      drop(12, 1.9, 0.95),
      drop(17.6, 2.4, 0.95),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'auto wash', 'vehicle wash', 'drive through wash', 'self service wash', 'pressure washer',
    'foam wash', 'car cleaning', 'interior cleaning', 'exterior wash', 'wax and polish',
    'valet cleaning', 'valeting', 'my car is dirty', 'car with water drops', 'book a wash',
    'wash package', 'jet wash', 'ceramic coating', 'car spa',
  ],
  tr: [
    'araç yıka', 'arabamı yıkatmak istiyorum', 'araba kirlendi', 'fırçalı yıkama',
    'otomatik yıkama', 'fırçasız yıkama', 'köpüklü yıkama', 'tazyikli su', 'jetonlu yıkama',
    'kendin yıka', 'dış yıkama', 'iç temizlik', 'pasta cila', 'seramik kaplama', 'detaylı temizlik',
    'koltuk yıkatma araçta', 'motor yıkama', 'araba parlatma', 'üstüne su damlayan araba',
    'sulu ve köpüklü araba', 'yıkama randevusu', 'yıkama paketi', 'yıkamacı',
    'oto bakım ve temizlik', 'araba yıkatma fiyatı',
  ],
};
