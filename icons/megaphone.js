import { line, maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Megaphone', tr: 'Reklam' },
  label: { en: 'Announcements', tr: 'Duyurular' },
  topic: 'Price and offers',
  sectors: ['core'],
  words: {
    en: ['advertising', 'announcement', 'announcements'],
    tr: ['megafon', 'duyuru', 'duyurular'],
  },
  aliases: { sfSymbols: ['megaphone'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 9],
          [8, 9, 0.3],
          [18, 3.6, 0.6],
          [18, 19.2, 0.6],
          [8, 14.6, 0.3],
          [2, 14.6],
        ],
        maxRadius(p, 1.6),
      ),
    ],
    lines: [
      line(
        [
          [5.4, 14.4],
          [6.5, 20.2],
          [9.7, 20.2],
          [9.1, 15],
        ],
        maxRadius(p, 1),
      ),
      !p.sharp ? 'M20 9.4A3 3 0 0 1 20 13.6' : 'M20.6 9V14',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'megaphone', 'advertising', 'announcement', 'ad', 'bullhorn', 'marketing', 'promotion',
    'broadcast news', 'shout out', 'campaign', 'announce', 'loudhailer', 'get the word out',
    'reach more customers', 'whats new', 'sponsored', 'place an ad', 'loud cone', 'press release',
    'latest news', 'boost my post', 'public notice', 'raise awareness', 'used at protests',
    'loudspeaker', 'broadcast', 'public address', 'pa system', 'news alert', 'spread the word',
    'notice',
  ],
  tr: [
    'reklam', 'megafon', 'duyuru', 'duyurular', 'anons', 'kampanya duyurusu', 'hoparlörlü boru',
    'haber ver', 'tanıtım', 'herkese duyur', 'pazarlama', 'yeni haberler', 'bağırma aleti', 'ilan',
    'sesimizi duyuralım', 'müşteri çekmek istiyorum', 'neler oluyor', 'yeniliklerimiz',
    'ilan vermek istiyorum', 'kampanyaları kaçırma', 'tellal', 'sponsorlu', 'öne çıkar',
    'basın bülteni', 'bağırarak duyuran', 'mitingde kullanılan', 'gelişmelerden haberdar ol',
    'marka bilinirliği', 'son dakika', 'bizden haberler', 'hoparlör', 'halka seslenmek', 'ilan et',
    'bağırmak', 'borazan hoparlör', 'miting', 'yayın anonsu',
  ],
};
