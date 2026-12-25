import { ellipse, evenRadius, path, rect, rotatePath } from '#draw';

export const about = {
  name: { en: 'Kayak', tr: 'Kano' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['canoe', 'paddling', 'rowing', 'kayaking'],
    tr: ['kayak', 'kürek çekme', 'su sporu', 'deniz kanosu'],
  },
};

export function draw(p) {
  const blade = (x) => rotatePath(path(rect(x, 9.8, 6, 4.4), evenRadius(p, 1.7)), 45);
  return {
    body: [rotatePath('M12 -1.8C18.2 3.8 18.2 20.2 12 25.8C5.8 20.2 5.8 3.8 12 -1.8z', 45)],
    dots: [ellipse(p.simple ? 1 : 1.2, 2.8, 45)],
    // The paddle lies under the hull, so that the hull stays whole.
    lines: [rotatePath('M3 12L7.8 12M16.2 12L21 12', 45)],
    solid: [blade(-0.4), blade(18.4)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'canoeing', 'paddle', 'water sport', 'outdoor sport', 'kayak rental', 'rowing boat',
    'paddle boat', 'river trip', 'dugout', 'canoe rental', 'lake ride', 'small boat', 'white water',
    'rapids', 'double ended paddle', 'sea kayak', 'one person boat', 'water adventure',
    'long narrow boat', 'boat you paddle sitting', 'paddling down a river', 'inflatable kayak',
    'against the current', 'life jacket', 'up the creek', 'two person boat', 'book a river tour',
    'guided paddle', 'kayaker', 'upstream',
  ],
  tr: [
    'kürekli tekne', 'tek kişilik tekne', 'nehirde kürek', 'göl gezisi', 'rafting', 'macera sporu',
    'çift ağızlı kürek', 'kano kiralama', 'doğa sporu', 'su üstünde', 'kayık', 'küçük tekne',
    'nehir turu', 'ahşap kayık', 'kano turu', 'kanoya binmek', 'akarsu', 'gölde kano',
    'su sporları merkezi', 'durgun su', 'nehirde küreğe asılmak', 'ince uzun tekne',
    'oturarak kürek çekilen', 'iki ucu sivri tekne', 'kanu', 'şişme kano', 'azmak turu',
    'akıntıya karşı', 'can yeleği', 'kürekçi', 'kano turu rezervasyonu', 'su üstünde gezinti',
    'kanoculuk', 'iki kişilik kano',
  ],
};
