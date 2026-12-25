import { circle, evenRadius, mirrorPath, path } from '#draw';

export const about = {
  name: { en: 'Sheep', tr: 'Koyun' },
  topic: 'Weather and nature',
  sectors: ['food', 'fashion'],
  words: {
    en: ['wool', 'lamb', 'mutton', 'livestock'],
    tr: ['yün', 'kuzu', 'küçükbaş', 'hayvancılık'],
  },
};

/** Curls on top of a narrow face, ears that hang to the sides. */
export function draw(p) {
  const ear = 'M17.4 11C19.4 9.8 21.6 11.2 22.6 14.2C20.6 15.6 18.4 15.2 17.2 13.6z';
  return {
    body: [
      'M12 1.8C14 1.8 15.6 2.7 16.2 4.2C18.6 3.9 20.4 5.5 20.2 7.6C20.1 9 19.3 10.2 18.1 10.6L18.1 15C18.1 19.2 15.6 22 12 22C8.4 22 5.9 19.2 5.9 15L5.9 10.6C4.7 10.2 3.9 9 3.8 7.6C3.6 5.5 5.4 3.9 7.8 4.2C8.4 2.7 10 1.8 12 1.8z',
    ],
    solid: [ear, mirrorPath(ear)],
    details: ['M5 9C5.8 11.2 9 11.2 9.8 9C10.6 11.2 13.4 11.2 14.2 9C15 11.2 18.2 11.2 19 9'],
    dots: [
      circle(9.7, 14.6, 1.2),
      circle(14.3, 14.6, 1.2),
      path(
        [
          [10.4, 17.4],
          [13.6, 17.4],
          [12, 19],
        ],
        evenRadius(p, 0.3),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sheep', 'ewe', 'lamb', 'wool', 'pure wool', 'farm animal', 'livestock', 'baa', 'flock',
    'mutton', 'woolly', 'counting sheep', 'cant sleep', 'sheep milk', 'shearing', 'merino wool',
    'black sheep', 'shepherd', 'fluffy farm animal', 'where wool comes from', 'baa baa',
    'animal sweaters come from', 'eid sacrifice', 'ram', 'lambkin', 'pen and pasture',
    'feta source', 'wool blanket', 'insomnia counting',
  ],
  tr: [
    'koyun', 'küçükbaş', 'yünlü hayvan', 'kuzu', 'saf yün', 'çiftlik hayvanı', 'meleyen hayvan',
    'sürü', 'hayvancılık', 'kurbanlık koyun', 'koyun sütü', 'koyun saymak', 'uykum gelmiyor',
    'kuzu eti', 'merinos yünü', 'çoban', 'kırkım', 'sürünün kara koyunu', 'mee', 'beee', 'meleyen',
    'kıvırcık tüylü hayvan', 'üstünden kazak yapılan', 'bayramda kesilen', 'kurban bayramı', 'koç',
    'toklu', 'kuzucuk', 'ağıl', 'mera', 'davar', 'süt ve peynir çiftliği', 'besi çiftliği',
  ],
};
