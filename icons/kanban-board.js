import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Kanban board', tr: 'Görev panosu' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['task board', 'to do columns', 'project board'],
    tr: ['iş panosu', 'yapılacaklar sütunu', 'görev kartları'],
  },
};

export function draw(p) {
  return {
    body: [
      path(rect(2, 2.6, 5.8, 18.8), evenRadius(p, 1.5)),
      path(rect(9.1, 2.6, 5.8, 11), evenRadius(p, 1.5)),
      path(rect(16.2, 2.6, 5.8, 14.8), evenRadius(p, 1.5)),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'board view', 'task tracker', 'todo doing done', 'cards in columns', 'project tracking',
    'sprint board', 'agile board', 'scrum board', 'sales pipeline board', 'move cards across',
    'stages view', 'sticky note wall', 'who is working on what', 'team tasks', 'workflow board',
    'columns of tasks', 'uneven vertical bars', 'progress board',
  ],
  tr: [
    'kanban', 'kanban tahtası', 'pano görünümü', 'görev takibi', 'iş takip tahtası',
    'yapılacak yapılıyor bitti', 'sütunlarda kartlar', 'farklı boyda dikey çubuklar',
    'işleri aşamalarına göre gör', 'kartları sürükleyerek ilerlet', 'proje panosu',
    'ekip iş listesi', 'süreç panosu', 'satış hunisi panosu', 'aşama aşama takip',
    'yapışkan not tahtası', 'kim ne üzerinde çalışıyor', 'işlerin durumu', 'sprint tahtası',
    'çevik yönetim', 'tahta görünümü', 'görevleri sütunlara diz', 'iş akış tahtası',
    'post it tahtası', 'proje takip ekranı', 'bekleyen devam eden tamamlanan',
  ],
};
