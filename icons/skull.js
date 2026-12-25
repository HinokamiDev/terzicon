import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Skull', tr: 'Kafatası' },
  topic: 'Games and culture',
  sectors: ['books', 'health'],
  words: {
    en: ['death', 'poison', 'pirate', 'skeleton head'],
    tr: ['kuru kafa', 'ölüm', 'zehir', 'korsan'],
  },
};

export function draw(p) {
  return {
    body: [
      'M12 2C17.4 2 21.4 5.8 21.4 10.8C21.4 13.6 20.2 15.8 18 17.2V20C18 21.2 17.2 22 16 22H8C6.8 22 6 21.2 6 20V17.2C3.8 15.8 2.6 13.6 2.6 10.8C2.6 5.8 6.6 2 12 2z',
    ],
    dots: [
      circle(8.4, 11, 2),
      circle(15.6, 11, 2),
      path(
        [
          [12, 13.6],
          [13.4, 16.2],
          [10.6, 16.2],
        ],
        evenRadius(p, 0.3),
      ),
    ],
    details: ['M10 19V22M14 19V22'],
    cutouts: ['M10 19V24M14 19V24'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skull', 'skull face', 'death', 'dead', 'danger of death', 'poison', 'deadly', 'pirate skull',
    'halloween skull', 'skeleton head', 'i am dead', 'game over skull', 'you died', 'lethal',
    'horror', 'heavy metal', 'killed in the game', 'bones', 'keep away from children', 'rat poison',
    'pirate flag', 'jolly roger', 'empty eye sockets', 'toxic label', 'high voltage danger',
    'tattoo', 'biker', 'cranium', 'day of the dead', 'dying of laughter',
  ],
  tr: [
    'kafatası', 'kuru kafa', 'iskelet kafası', 'ölüm', 'zehir', 'zehirli madde', 'korsan kafası',
    'ölümcül', 'cadılar bayramı kafası', 'öldüm gülmekten', 'korkunç', 'dikkat ölüm tehlikesi',
    'kurukafa', 'oyunda öldüm', 'korku filmi', 'korsan bayrağı', 'oyun bitti', 'can kaybı',
    'içersen ölürsün', 'çocuklardan uzak tut', 'fare zehiri', 'ilaç şişesindeki kafa',
    'boş göz çukurları', 'elektrik direğindeki işaret', 'yüksek gerilim tehlikesi', 'kelle',
    'kafa kemiği', 'mezarlık', 'rakçı tişörtü', 'motosikletçi dövmesi', 'dövme', 'gotik',
    'iskelet yüz', 'tarım ilacı uyarısı',
  ],
};
