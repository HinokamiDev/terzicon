import { circle } from '#draw';

export const about = {
  name: { en: 'Git fork', tr: 'Depo çatalı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['fork', 'forked repository', 'copy a repository', 'fork a project'],
    tr: ['fork', 'forkla', 'depoyu çatalla', 'projeyi çatalla'],
  },
};

export function draw() {
  return {
    // The nodes of `git-branch`: one repository below, two copies above.
    body: [circle(5.4, 5.2, 3.2), circle(18.6, 5.2, 3.2), circle(12, 18.8, 3.2)],
    lines: ['M5.4 8V8.4A3.8 3.8 0 0 0 9.2 12.2H14.8A3.8 3.8 0 0 0 18.6 8.4V8', 'M12 12.2V16'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'my copy of a repo', 'number of forks', 'fork count', 'forked from', 'open source fork',
    'my forks', 'y shape with circles', 'three connected circles', 'one into two',
    'copy to my account', 'start from another project', 'community version',
    'contribute to a project', 'split off a project', 'upstream repository', 'clone to my profile',
    'duplicate a repo', 'forking', 'make my own version', 'diverge from original',
    'two circles above one', 'fork this repo', 'open source contribution', 'independent copy',
    'people who forked',
  ],
  tr: [
    'çatallama', 'forklamak', 'depoyu kendi hesabıma kopyala', 'çatal sayısı', 'kaç kez forklanmış',
    'açık kaynak projeyi kopyala', 'başkasının projesinden başla', 'projenin kendi kopyam',
    'y şeklinde üç daire', 'birbirine bağlı üç daire', 'birden ikiye ayrılan', 'projeyi ayır',
    'türetilmiş proje', 'forklarım', 'depoyu kopyala', 'projeye katkı yap', 'repoyu forkla',
    'repo kopyası', 'ayrı koldan geliştir', 'kendi sürümünü oluştur', 'kopyasını al geliştir',
    'üstte iki altta tek', 'kopya projeler', 'forklayan kişiler', 'açık kaynak katkısı',
    'orijinalden ayrılan kopya', 'forklandı', 'çatal gibi ayrılan çizgi',
  ],
};
