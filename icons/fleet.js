import { line, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Fleet', tr: 'Filo' },
  topic: 'Vehicles',
  sectors: ['automotive', 'logistics'],
  words: { en: ['cars'], tr: ['araç filosu', 'kurumsal araç'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [4.9, 9.2],
          [13.5, 9.2],
          [15.2, 13.8, 0.2],
          [16.8, 15.4, 0.5],
          [16.8, 20.2, 0.5],
          [2, 20.2, 0.5],
          [2, 15.4, 0.5],
          [3.4, 13.8, 0.2],
        ],
        maxRadius(p, 1.8),
      ),
    ],
    details: p.simple ? null : ['M4 14.1H14.8'],
    solid: ['M3 19h3.2v3h-3.2zM12.6 19h3.2v3h-3.2z'],
    lines: [
      line(
        [
          [8, 6.6],
          [9.2, 2 + half],
          [17.4, 2 + half],
          [19.2, 7, 0.2],
          [22 - half, 9.4, 0.5],
          [22 - half, 15.4],
          [19.2, 15.4],
        ],
        maxRadius(p, 1.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fleet', 'car fleet', 'company cars', 'corporate vehicles', 'multiple cars', 'fleet sales',
    'fleet management', 'business vehicles', 'group of cars', 'vehicle pool', 'fleet leasing',
    'work cars', 'cars for my staff', 'business customers', 'buying many cars', 'bulk car purchase',
    'lined up vehicles', 'convoy', 'corporate leasing', 'employee cars', 'manage our vehicles',
    'row of cars', 'commercial accounts', 'whole set of vehicles',
  ],
  tr: [
    'filo', 'araç filosu', 'kurumsal araç', 'şirket araçları', 'birden fazla araç',
    'araçlar topluluğu', 'filo satış', 'filo kiralama', 'toplu araç alımı', 'şirket arabası',
    'yan yana arabalar', 'araç parkı', 'kurumsal satış', 'firma için araç',
    'şirkete araba alacağız', 'personele araç', 'onlarca araba lazım', 'işletmeler için araç',
    'sıra sıra arabalar', 'konvoy', 'kurumsal kiralama', 'ticari müşteriler', 'araç takip yönetimi',
    'toptan araba', 'tüzel kişi araç alımı', 'servis araçları', 'çalışanlarımıza araba',
    'birkaç araba birden', 'kurumsal çözümler araç', 'iş ortakları araçları',
  ],
};
