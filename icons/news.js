import { evenRadius, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'News', tr: 'Haber' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['newspaper', 'press', 'articles', 'blog', 'press room'],
    tr: ['gazete', 'haberler', 'basın', 'duyurular', 'dergi'],
  },
  aliases: { sfSymbols: ['newspaper'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 3.6],
          [17.6, 3.6],
          [17.6, 20.4, 0],
          [2, 20.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    lines: [
      line(
        [
          [17.2, 8.6],
          [22 - half, 8.6],
          [22 - half, 20.4 - half, { radius: 1.8 }],
          [15.6, 20.4 - half],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: p.simple
      ? ['M5.8 8.4H13.8M5.8 13.4H13.8']
      : ['M10.8 8.2H13.8M10.8 11.8H13.8M5.8 16H13.8'],
    dots: p.simple ? null : [path(rect(5.6, 7.2, 3.4, 5.6), noRadius(p))],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what happened today', 'whats going on', 'folded paper with text', 'read in the morning',
    'company news', 'announcements', 'our stories', 'updates', 'newsroom', 'magazine',
    'current events', 'for journalists', 'newspaper', 'news', 'press', 'headlines',
    'breaking news', 'latest news', 'article', 'journal', 'press release', 'in the news',
    'read the news', 'daily paper', 'media coverage', 'essay', 'column',
  ],
  tr: [
    'neler olmuş', 'ülkede ne var ne yok', 'bugün ne oldu', 'yeni ne var',
    'katlanmış kağıtta yazılar', 'sabahları okunan', 'bayiden alınan', 'ceride', 'havadis',
    'bizden haberler', 'şirket haberleri', 'medya', 'kampanya duyuruları', 'makaleler',
    'yazılarımız', 'gazete', 'haber', 'haberler', 'basın', 'güncel haberler', 'son dakika',
    'gündem', 'köşe yazısı', 'manşet', 'yayın organı', 'basında biz', 'basın bülteni',
    'duyurular ve haberler', 'haber oku', 'dergi benzeri', 'makale', 'yazılar', 'deneme yazısı',
    'dosya konusu',
  ],
};
