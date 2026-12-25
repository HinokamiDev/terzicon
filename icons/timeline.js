import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Timeline', tr: 'Zaman çizelgesi' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['gantt', 'project plan', 'schedule', 'roadmap'],
    tr: ['proje takvimi', 'iş planı', 'aşamalar'],
  },
};

export function draw(p) {
  return {
    solid: [
      [2, 3.4, 10],
      [6.6, 10, 10.4],
      [12, 16.6, 10],
    ].map(([x, y, w]) => path(rect(x, y, w, 4), evenRadius(p, 1.3))),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'timeline', 'roadmap', 'chronology', 'milestones', 'process steps', 'events',
    'project schedule', 'our story', 'history line', 'progress stages', 'sequence of events',
    'changelog', 'when will it be done', 'year by year', 'company history', 'dots on a line',
    'what happened when', 'life story', 'history lesson', 'project deadlines', 'career path',
    'since we were founded', 'order of events', 'upcoming releases',
  ],
  tr: [
    'zaman çizelgesi', 'zaman tüneli', 'kronoloji', 'yol haritası', 'aşamalar', 'süreç adımları',
    'tarihçemiz', 'olay akışı', 'dönüm noktaları', 'sıralı olaylar', 'proje takvimi',
    'kilometre taşları', 'nasıl ilerliyor', 'adım adım süreç', 'yıllara göre',
    'ne zaman bitecek bu iş', 'hangi aşamadayız', 'hayat hikayem', 'yıl yıl olaylar',
    'geçmişten bugüne', 'şirketin hikayesi', 'tarih şeridi', 'çizgi üstünde noktalar',
    'tarih dersi', 'inşaat programı', 'gant şeması', 'taymlayn', 'ne olmuş sırayla',
    'kuruluşumuzdan bugüne', 'özgeçmiş sıralaması', 'termin planı',
  ],
};
