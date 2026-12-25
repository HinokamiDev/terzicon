import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Archive', tr: 'Arşiv' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['store away', 'old records', 'archive box'],
    tr: ['arşivle', 'eski kayıtlar', 'kutuya kaldır', 'geçmiş belgeler'],
  },
  aliases: { sfSymbols: ['archivebox'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3],
          [22, 3],
          [22, 8.8, 0.4],
          [20.4, 8.8, 0],
          [20.4, 21],
          [3.6, 21],
          [3.6, 8.8, 0],
          [2, 8.8, 0.4],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: ['M2 8.8H22', 'M9.4 13.2H14.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'archived', 'storage box', 'file box', 'box with lid', 'past orders', 'old messages',
    'move to archive', 'unarchive', 'hide without deleting', 'keep for later', 'put away',
    'past issues', 'document storage', 'records', 'filing', 'older posts', 'closed cases',
    'clear my inbox', 'find old files',
  ],
  tr: [
    'belge kutusu', 'evrak dolabı', 'kapaklı kutu', 'karton kutu', 'dosyaları sakla',
    'geçmiş kayıtlar', 'eski siparişler', 'eski yazılar', 'arşivden çıkar', 'depoya kaldır',
    'rafa kaldır', 'silmeden kaldır', 'gözümün önünden kalksın', 'şimdilik dursun',
    'ileride lazım olur', 'geçen yılın belgeleri', 'eski mesajlarım', 'tamamlanan işler',
    'geçmiş sayılar', 'bülten arşivi', 'eski duyurular', 'evrakları kaldır', 'sandığa koy',
    'dosya deposu', 'kapanan dosyalar', 'nereye kaldırmıştım',
  ],
};
