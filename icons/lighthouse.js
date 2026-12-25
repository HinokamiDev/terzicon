import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Lighthouse', tr: 'Deniz feneri' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['beacon', 'light tower', 'harbor light'],
    tr: ['fener', 'ışık kulesi', 'kıyı feneri'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8.6, 9.8, 0],
          [15.4, 9.8, 0],
          [17.4, 22, 0.6],
          [6.6, 22, 0.6],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: ['M6.6 15.6H17.4'],
    solid: [
      path(
        [
          [7.6, 5.4],
          [12, 2, 0.6],
          [16.4, 5.4],
        ],
        evenRadius(p, 0.6),
      ),
      path(rect(9.4, 5, 5.2, 5), noRadius(p)),
    ],
    lines: ['M5.8 6.4L3 5.2M5.8 9.4L3 10.6M18.2 6.4L21 5.2M18.2 9.4L21 10.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lighthouse', 'guidance', 'coast', 'maritime', 'seaside', 'guiding light',
    'tower with light beams', 'guide for ships', 'on the cliff', 'by the sea', 'sailors',
    'sea navigation', 'shows the way', 'lighthouse keeper', 'rocky shore', 'coastal walk',
    'tall tower near the ocean', 'rotating light at night', 'striped tower',
    'keeps ships off rocks', 'pharos', 'foghorn', 'mentoring', 'find your way home', 'nautical',
    'lost at sea', 'light at the shore',
  ],
  tr: [
    'deniz feneri', 'yol gösteren', 'sahil', 'gemilere işaret', 'yol gösterici', 'liman feneri',
    'burun feneri', 'ışık saçan kule', 'kıyıdaki kule', 'fener bekçisi', 'gemilere yol gösteren',
    'kayalıktaki kule', 'denizciler', 'burundaki fener', 'sahil kasabası', 'gece denizde ışık',
    'fenere yürüyüş', 'gemiler karaya oturmasın diye', 'denizin kenarındaki ışıklı kule',
    'geceleyin dönüp duran ışık', 'kırmızı beyaz çizgili kule', 'kız kulesi', 'şile feneri',
    'fenerbahçe', 'fanar', 'far kulesi', 'sis düdüğü', 'denizde yolunu kaybetmek', 'fener adası',
    'rehberlik hizmeti', 'mentorluk', 'dönen projektör', 'fener gezisi',
  ],
};
