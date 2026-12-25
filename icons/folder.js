import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Folder', tr: 'Klasör' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['files', 'directory', 'my documents', 'archive'],
    tr: ['dosyalar', 'dosya klasörü', 'belgelerim', 'dizin'],
  },
  aliases: { sfSymbols: ['folder'] },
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
    details: ['M2 10.8H22'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'where is my file', 'keep files together', 'put files in', 'group documents', 'my collections',
    'paperwork', 'filing', 'holder with a tab', 'downloads', 'binder', 'my projects',
    'sort documents', 'folder', 'file folder', 'directory', 'new folder', 'open folder',
    'my documents', 'archive', 'organize files', 'move to folder', 'browse files', 'project folder',
    'yellow folder',
  ],
  tr: [
    'dosyam nerede', 'belgeleri bir arada tut', 'dosyaları topla', 'faturalarım nerede', 'evraklar',
    'içine dosya konan', 'sekmeli dosya', 'kulakçıklı karton dosya', 'dosya dolabı',
    'belgeleri grupla', 'listelerimi ayır', 'koleksiyonlarım', 'portfolyo', 'indirilenler',
    'evraklarımı sakla', 'klasör', 'dosya klasörü', 'dosyalar', 'sarı klasör', 'dizin', 'klasör aç',
    'yeni klasör', 'belgelerim', 'arşiv', 'dosyaları düzenle', 'klasöre taşı', 'evrak dosyası',
    'koleksiyonu grupla', 'proje klasörü', 'dosya gözat',
  ],
};
