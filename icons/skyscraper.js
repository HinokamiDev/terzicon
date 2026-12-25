import { capInset, circle, evenRadius, ground, path, round } from '#draw';

export const about = {
  name: { en: 'Skyscraper', tr: 'Gökdelen' },
  topic: 'Stores and places',
  sectors: ['travel', 'finance'],
  words: {
    en: ['high rise', 'tower block', 'office tower'],
    tr: ['kule', 'yüksek bina', 'plaza', 'iş kulesi'],
  },
};

export function draw(p) {
  const rows = p.simple ? [13, 17.4] : [12, 15.4, 18.8];
  return {
    body: [
      path(
        [
          [9, 5.2],
          [15, 5.2],
          [15, 8.4, 0],
          [17.8, 8.4],
          [17.8, 22, 0],
          [6.2, 22, 0],
          [6.2, 8.4],
          [9, 8.4, 0],
        ],
        evenRadius(p, 0.9),
      ),
    ],
    dots: rows.flatMap((y) => [circle(10.1, y, 1), circle(13.9, y, 1)]),
    lines: [`M12 6V${round(2 + capInset(p))}`, ground(p)],
  };
}

export const options = { maxWeight: 2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tall building', 'city skyline', 'downtown', 'business district', 'tallest building',
    'many floors', 'big city', 'observation deck', 'financial district', 'head office',
    'building with a spire', 'view from the top', 'corporate headquarters', 'top floor',
    'glass tower', 'metropolis', 'really tall tower', 'manhattan', 'new york buildings',
    'building touching the clouds', 'scraping the sky', 'office high rise for rent',
    'sixty story building', 'empire state', 'concrete jungle', 'dubai towers', 'penthouse office',
    'commercial tower',
  ],
  tr: [
    'çok katlı bina', 'şehir silüeti', 'iş merkezi', 'en yüksek bina', 'büyük şehir',
    'seyir terası', 'finans merkezi', 'genel müdürlük', 'kırkıncı kat', 'rezidans',
    'bulutlara değen bina', 'şirket merkezi', 'tepesinde anten olan bina', 'en üst kat',
    'kaç katlı', 'plaza çalışanı', 'gökdelen manzarası', 'dev bina', 'göğe uzanan yapı',
    'kule gibi apartman', 'levent plazaları', 'maslaktaki binalar', 'new york binaları',
    'kırk katlı bina', 'camdan yüksek yapı', 'asansörle bitmeyen katlar', 'skyskreyper',
    'plaza dili', 'kurumsal şirket binası', 'ofis kulesi kiralama',
  ],
};
