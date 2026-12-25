import { evenRadius, ground, path } from '#draw';

export const about = {
  name: { en: 'Under construction', tr: 'Yapım aşamasında' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['maintenance mode', 'traffic cone', 'work in progress', 'coming soon'],
    tr: ['trafik konisi', 'site bakımda', 'çalışma var', 'yakında açılıyor'],
  },
};

/** A traffic cone. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [9.8, 2],
          [14.2, 2],
          [19.4, 21.4, 0],
          [4.6, 21.4, 0],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [ground(p)],
    details: ['M7.8 9.4H16.2M6 15.4H18'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'site not ready', 'page not ready', 'not finished yet', 'be right back', 'back soon',
    'temporarily closed', 'temporarily down', 'down for maintenance', 'scheduled maintenance',
    'site is being updated', 'we are working on it', 'being built', 'orange cone', 'striped cone',
    'road cone', 'road works', 'roadwork', 'construction site', 'in development', 'beta', 'wip',
    'launching soon', 'construction', 'under construction', 'roadblock', 'barricade', 'barrier',
    'work in progress', 'maintenance mode', 'coming soon', 'road closed', 'blockade',
    'striped barrier', 'traffic cone', 'cone', 'safety cone', 'pylon', 'witches hat',
    'road maintenance', 'caution cone', 'parking cone', 'training cone', 'lane closure',
  ],
  tr: [
    'site neden açılmıyor', 'sayfa hazır değil', 'henüz hazır değil', 'daha bitmedi',
    'hazırlanıyor', 'çok yakında', 'az kaldı', 'yakında hizmetinizde', 'geçici olarak kapalı',
    'kısa süre sonra döneceğiz', 'bakım çalışması', 'bakım modu', 'güncelleme yapılıyor',
    'yeniliyoruz', 'sitemiz yenileniyor', 'tadilattayız', 'inşaat halinde', 'şantiye',
    'turuncu koni', 'çizgili huni', 'yoldaki turuncu şey', 'duba', 'yol çalışması', 'yol kapalı',
    'sürücü kursu', 'geliştirme aşamasında', 'inşaat bariyeri', 'yapım aşamasında', 'bakımdayız',
    'çizgili bariyer', 'sarı siyah bariyer', 'sayfa hazırlanıyor', 'çalışma var', 'inşaat işareti',
    'bariyer', 'site yapım aşamasında', 'yakında açılıyoruz', 'trafik konisi', 'koni',
    'trafik dubası', 'yol dubası', 'çizgili koni', 'park yasağı dubası', 'uyarı konisi',
    'yol bakım konisi', 'sürücü kursu konisi', 'parkur konisi', 'dikkat çalışma',
    'huni şeklinde işaret',
  ],
};
