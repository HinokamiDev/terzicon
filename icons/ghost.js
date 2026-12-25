import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Ghost', tr: 'Hayalet' },
  topic: 'Games and culture',
  sectors: ['baby', 'books'],
  words: {
    en: ['page not found', 'halloween', 'spooky', 'empty'],
    tr: ['sayfa bulunamadı', 'cadılar bayramı', 'korku', 'boş sayfa'],
  },
};

/** Page not found. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [3.6, 10.2, 0],
          [3.6, 22],
          [7.8, 19],
          [12, 22],
          [16.2, 19],
          [20.4, 22],
          [20.4, 10.2, 0],
        ],
        evenRadius(p, 0.8),
      ).replace('z', 'A8.4 8.2 0 0 0 3.6 10.2z'),
    ],
    dots: [circle(9, 10.6, 1.6), circle(15, 10.6, 1.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'nothing here', 'nobody here', 'lost page', '404', 'bedsheet with eyes', 'scary', 'scary movie',
    'costume party', 'incognito', 'invisible mode', 'disappeared', 'no items yet', 'ghost',
    'spooky', 'spirit', 'phantom', 'boo', 'haunted', 'haunted house', 'halloween ghost', 'spectre',
    'poltergeist', 'ghost mode', 'vanish', 'ghosting',
  ],
  tr: [
    'burada kimse yok', 'burada bir şey yok', 'aradığınız sayfa yok', 'dört yüz dört',
    'çarşaf giymiş', 'altı dalgalı beyaz şey', 'umacı', 'gulyabani', 'kostüm partisi',
    'korku filmi', 'cevap yazmadan kaybolan', 'gizli mod', 'gizlice gez', 'korkunç bir şey',
    'henüz bir şey eklenmemiş', 'hayalet', 'öcü', 'hortlak', 'ruh', 'cadılar bayramı hayaleti',
    'beyaz çarşaflı', 'korkutucu', 'perili ev', 'görünmez biri', 'sevimli hayalet', 'böö',
    'korku oyunu', 'ortadan kaybolmak', 'hayaletli', 'korkuttum seni',
  ],
};
