import { evenRadius, line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Folder shortcut', tr: 'Klasör kısayolu' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['folder alias', 'shortcut to folder', 'linked folder', 'move to folder'],
    tr: ['klasör bağlantısı', 'bağlı klasör', 'klasöre taşı', 'dizin kısayolu'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 3.6],
          [9.2, 3.6],
          [11.6, 6.6, 0.4],
          [22, 6.6],
          [22, 20.4],
          [2, 20.4],
        ],
        evenRadius(p, 2.2),
      ),
    ],
    details: [
      'M7.6 16.4A3.1 3.1 0 0 1 10.7 13.3H16',
      line(
        [
          [13.6, 10.7],
          [16.2, 13.3],
          [13.6, 15.9],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'jump to folder', 'go to folder', 'folder with arrow', 'folder with curved arrow',
    'open original folder', 'quick access folder', 'create folder shortcut', 'directory symlink',
    'points to another folder', 'send to another folder', 'show in folder', 'folder reference',
    'forward folder', 'mounted folder', 'cant find that folder again', 'one click to my folder',
    'desktop folder with an arrow', 'symbolic link folder', 'reveal in finder',
    'open file location', 'link to a directory', 'redirected folder', 'shortcut on my desktop',
    'leads to a different folder', 'favorite folder link',
  ],
  tr: [
    'klasöre git', 'klasör kısayolu oluştur', 'içinde ok olan klasör', 'oklu klasör',
    'asıl klasörü aç', 'klasöre hızlı erişim', 'masaüstüne klasör kısayolu',
    'başka klasörü gösteren', 'dosyanın bulunduğu klasör', 'klasörde göster',
    'başka klasöre gönder', 'klasörü yönlendir', 'bağlantılı dizin', 'sembolik klasör',
    'klasörü taşı', 'klasörü bulamıyorum kısayol koyayım', 'her seferinde aramayayım',
    'masaüstünden tek tıkla klasör', 'dosyaları öbür klasöre aktar', 'kıvrık oklu sarı dosya',
    'klasör linki', 'folder link', 'şortkat', 'ağdaki klasöre bağlan', 'dosya konumunu aç',
    'klasörü paylaşım yoluna bağla', 'başka yerdeki klasöre kapı', 'sık kullanılan klasör',
    'klasöre atla',
  ],
};
