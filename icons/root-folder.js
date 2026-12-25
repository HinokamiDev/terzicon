import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Root folder', tr: 'Kök klasör' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['root directory', 'top level folder', 'base folder', 'main directory'],
    tr: ['kök dizin', 'ana klasör', 'ana dizin', 'en üst klasör'],
  },
};

/** The slash is how a path to the root folder is written. */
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
    details: ['M10.2 17L13.8 10'],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'folder with a slash', 'highest folder', 'start of the tree', 'project root',
    'parent of all folders', 'first folder', 'home directory', 'go to the top folder',
    'where everything is', 'main folder', 'site root', 'top of the hierarchy', 'back to root',
    'starting folder', 'drive root', 'lost inside subfolders', 'outermost folder',
    'the folder that holds everything', 'root dir', 'public html', 'ftp home', 'c drive',
    'slash folder', 'base path', 'upload to the main directory', 'back to the very top',
  ],
  tr: [
    'içinde eğik çizgi olan klasör', 'eğik çizgili klasör', 'en baştaki klasör', 'en üst dizin',
    'proje kökü', 'bütün klasörlerin üstü', 'başlangıç klasörü', 'her şeyin içinde olduğu klasör',
    'dizin ağacının başı', 'köke dön', 'sitenin ana dizini', 'üst klasöre çık',
    'hiyerarşinin tepesi', 'sürücünün kökü', 'klasörlerin içinde kayboldum',
    'en başa dönmek istiyorum', 'hepsinin içinden çıktığı klasör', 'yan çizgili dosya',
    'rut klasörü', 'root', 'c sürücüsü', 'dosyayı ana dizine at', 'ftp ana dizini', 'anne klasör',
    'en dıştaki klasör', 'kaynak dizin', 'site dosyalarının olduğu yer', 'ağacın kökü',
  ],
};
