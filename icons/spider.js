import { capInset, ellipse, evenRadius, line, mirrorPath } from '#draw';

export const about = {
  name: { en: 'Spider', tr: 'Örümcek' },
  topic: 'Weather and nature',
  sectors: ['home', 'software'],
  words: {
    en: ['web crawler', 'tarantula', 'arachnid', 'pest'],
    tr: ['örümcek ağı', 'tarantula', 'site tarayıcı', 'haşere'],
  },
};

/** Eight thin legs with high knees; the bug has six straight ones. */
export function draw(p) {
  const c = capInset(p) * 0.65;
  const legs = [
    [
      [13, 9],
      [17.4, 7],
      [16.6, 2 + c],
    ],
    [
      [13, 11.2],
      [19.2, 10.2],
      [21.8 - c, 5.2],
    ],
    [
      [14, 14],
      [19.2, 14.2],
      [21.8 - c, 19],
    ],
    [
      [14, 16.8],
      [17.4, 17.8],
      [16.6, 22 - c],
    ],
  ].map((leg) => line(leg, evenRadius(p, 1.2)));
  return {
    fineLines: [...legs, ...legs.map(mirrorPath)],
    solid: [ellipse(4, 4.8, 0, 12, 15), ellipse(2.6, 2.6, 0, 12, 8.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spider', 'spiders', 'arachnid', 'eight legs', 'cobweb', 'spider web', 'web crawler', 'crawler',
    'creepy crawly', 'halloween spider', 'arachnophobia', 'tarantula', 'black widow', 'spider bite',
    'search engine bot', 'pest control', 'spins a web', 'scared of bugs', 'googlebot',
    'hanging from the ceiling', 'creepy bug', 'itsy bitsy', 'venomous bug', 'exterminator',
    'web spinner', 'daddy long legs', 'dusty corner cobwebs', 'index my site',
    'haunted house decoration',
  ],
  tr: [
    'örümcek', 'sekiz bacaklı', 'örümcek ağı', 'ağ ören', 'tarantula', 'örümcek korkusu',
    'kara dul', 'web örümceği', 'site tarayıcı bot', 'cadılar bayramı', 'haşere',
    'evde örümcek var', 'örümcek ısırığı', 'böcek ilaçlama', 'köşede ağ kurmuş', 'ürkütücü hayvan',
    'böcekten korkuyorum', 'tavandan sarkan böcek', 'ipiyle inen', 'bacaklı küçük yaratık',
    'zehirli böcek', 'spaydır', 'örümcek adam gibi', 'arama motoru botu', 'bodrumda ağ var',
    'örümceklenmiş köşe', 'haşere kontrol', 'eklem bacaklı', 'böcü', 'sekiz ayaklı',
    'ev temizliği tavan köşesi', 'korku temalı',
  ],
};
