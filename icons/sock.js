import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Sock', tr: 'Çorap' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: { en: ['socks', 'hosiery', 'stockings'], tr: ['çoraplar', 'soket çorap', 'iç giyim'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [8.6, 2],
          [17.8, 2],
          [17.8, 14, { radius: 3 }],
          [9.6, 22.2, { radius: 4.4 }],
          [1.6, 17.6, { radius: 3.6 }],
          [8.6, 11.6, { radius: 2 }],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M8.6 6.6H17.8'].concat(p.simple ? [] : ['M12.8 14.2A3.6 3.6 0 0 1 17.8 12.4']),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'my feet are cold', 'worn inside shoes', 'lost the other one', 'always missing one',
    'no show socks', 'tights', 'knee high', 'christmas stocking', 'baby socks', 'foot warmer',
    'cotton socks', 'non slip socks', 'sock', 'socks', 'hosiery', 'footwear', 'ankle sock',
    'stocking', 'clothing', 'apparel', 'laundry', 'wool socks', 'underwear and socks',
    'pair of socks',
  ],
  tr: [
    'ayağım üşüyor', 'ayakkabının içine giyilen', 'teki kayıp', 'teki kaybolan',
    'çift çift satılan', 'kaydırmaz çorap', 'babet çorabı', 'külotlu çorap', 'bebek çorabı',
    'yılbaşı çorabı', 'hediye çorap', 'dizaltı', 'ayak ısıtan', 'yazlık patik', 'çorap çekmecesi',
    'çorap', 'soket çorap', 'patik', 'çorap çeşitleri', 'ayak giysisi', 'uzun çorap',
    'kışlık çorap', 'çorap al', 'iç giyim', 'çamaşır', 'ayağa giyilen', 'çorap paketi',
    'spor çorabı', 'yün çorap',
  ],
};
