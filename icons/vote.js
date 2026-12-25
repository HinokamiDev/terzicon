import { evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Vote', tr: 'Oy' },
  topic: 'Contact',
  sectors: ['education'],
  words: {
    en: ['ballot box', 'election', 'cast a vote', 'poll'],
    tr: ['oy ver', 'oy sandığı', 'seçim sandığı', 'oylama'],
  },
};

/** A marked ballot halfway into the box. */
export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 13, 20, 9), evenRadius(p, 1.8))],
    lines: [
      line(
        [
          [5 + half, 14],
          [5 + half, 2 + half],
          [19 - half, 2 + half],
          [19 - half, 14],
        ],
        evenRadius(p, 1.6),
      ),
      'M9.2 7.8L11.3 9.9L14.9 6.1',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'vote', 'election day', 'ballot', 'ballot paper', 'voting', 'go to the polls', 'cast your vote',
    'polling station', 'democracy', 'referendum', 'choose a candidate', 'count the votes',
    'vote now', 'paper into a box', 'politics', 'voter', 'who should i vote for',
    'pick your favorite', 'envelope into a box', 'slot in a box', 'elect a president', 'plebiscite',
    'suffrage', 'exit poll', 'class president election', 'have your say', 'poll worker',
    'voter registration',
  ],
  tr: [
    'oy', 'oy kullan', 'oyunu kullan', 'sandık', 'seçim günü', 'seçim sonuçları', 'oy pusulası',
    'demokrasi', 'referandum', 'aday seç', 'sandığa git', 'oyları say', 'kutuya giren kâğıt',
    'siyaset', 'seçmen', 'halk oylaması', 'yerel seçim', 'genel seçim', 'kime oy versem',
    'muhtar seçimi', 'zarfı sandığa atmak', 'içine kâğıt atılan sandık', 'mühür basmak', 'rey',
    'rey vermek', 'intihap', 'plebisit', 'sandık görevlisi', 'müşahit', 'apartman yönetimi seçimi',
    'yılın ürününü seç', 'favorini oyla', 'ankete katıl', 'sınıf başkanı seçimi',
  ],
};
