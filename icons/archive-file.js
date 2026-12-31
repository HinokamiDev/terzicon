import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Archive file', tr: 'Arşiv dosyası' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['archived document', 'file in storage', 'old document', 'archived file'],
    tr: ['arşivlenmiş belge', 'arşivdeki dosya', 'eski belge', 'arşiv belgesi'],
  },
};

/** The sheet of `document` with an archive box in front of it. */
export function draw(p) {
  const box = evenRadius(p, 0.8);
  return {
    body: [
      path(
        [
          [2, 2],
          [11.6, 2, 0.3],
          [17.2, 7.6, 0.3],
          [17.2, 21.4],
          [2, 21.4],
        ],
        p,
      ),
    ],
    details: [p.simple ? 'M6 7.4H10.4' : 'M6 7H10.8'],
    gap: [path(rect(7.2, 10, 16, 14), box)],
    // Wide lid, narrower case, handle: the same box as `archive`.
    solid: [
      path(rect(8.8, 11.6, 13.2, 3.7), box),
      path(
        [
          [10, 16.8, 0],
          [20.8, 16.8, 0],
          [20.8, 22],
          [10, 22],
        ],
        box,
      ) + 'M13.4 18.2V19.8H17.4V18.2z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'move file to archive', 'archive this document', 'file away', 'past documents', 'keep a record',
    'long term storage', 'records office', 'document box', 'page with a box', 'closed cases',
    'old contracts', 'retention', 'stored file', 'historical record', 'put the file away',
    'archived invoices', 'hide without deleting', 'paper with storage box', 'keep old paperwork',
    'remove from active list', 'archiving', 'completed paperwork', 'move out of sight',
    'inactive document', 'store for later reference', 'document retention policy',
  ],
  tr: [
    'belgeyi arşive kaldır', 'dosyayı arşivle', 'eski dosyalar', 'geçmiş dosyalar',
    'saklanan belge', 'evrak arşivi', 'evrak kutusu', 'üstünde kutu olan sayfa',
    'kapanmış dosyalar', 'eski sözleşmeler', 'belge saklama', 'saklama süresi',
    'dosyayı rafa kaldır', 'arşive gönder', 'eski faturalar', 'kayıt altına al',
    'kutuya kaldırılan kağıt', 'dosyayı kaldır ama silme', 'arşivlemek', 'arşivle',
    'arşivlenen belgeler', 'depoya kaldırılan evrak', 'eski kayıtları sakla',
    'kullanılmayan belgeyi kaldır', 'kapaklı kutulu belge', 'belge depoda dursun',
    'muhasebe geçmiş evrakları', 'listeden gizle ama sakla', 'evrakı saklamak',
    'tamamlanan işin belgesi',
  ],
};
