import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Zip file', tr: 'Sıkıştırılmış dosya' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['compressed file', 'zip archive', 'zipped', 'rar'],
    tr: ['zip dosyası', 'sıkıştırılmış arşiv', 'rar dosyası', 'ziplenmiş dosya'],
  },
};

export function draw(p) {
  const teeth = [
    [9.5, 4],
    [12, 5.9],
    [9.5, 7.8],
  ];
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    dots: teeth.map(([x, y]) => path(rect(x, y, 2.5, 1.9), noRadius(p))),
    details: [path(rect(10.3, 12.2, 3.4, 5.2), evenRadius(p, 1.4))],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'zip', 'unzip', 'zipper on a page', 'archive file', 'compress files', 'extract files',
    'uncompress', '7z', 'tar file', 'make the file smaller', 'download all as zip',
    'bundle files together', 'many files in one', 'file with a zipper', 'shrink files',
    'zipped folder', 'send several files at once', 'file too big to email', 'winrar', 'open a zip',
    'squash files', 'press kit download', 'zip wont open', 'gzip', 'all photos in one download',
    'pack into an archive', 'paper with a zip fastener', 'password protected archive',
    'compress to send',
  ],
  tr: [
    'zip', 'rar', 'fermuarlı sayfa', 'arşiv dosyası', 'dosyaları sıkıştır', 'zipten çıkar',
    'arşivi aç', 'dosyayı küçült', 'hepsini tek dosyada indir', 'toplu indir',
    'dosyaları birleştirip gönder', 'sıkıştırılmış klasör', 'paketlenmiş dosya', 'zip olarak indir',
    'ziple', 'fermuarlı dosya', 'mail için küçült', 'dosya çok büyük gitmiyor', 'maile sığmıyor',
    'sıkıştırılmış dosyayı aç', 'tek pakette topla', 'zip açılmıyor', 'fermuar çizili kağıt',
    'dosya ekstrakt et', 'rardan çıkar', 'arşivle ve gönder', 'tüm fotoğrafları tek indir',
    'yer kaplamasın diye sıkıştır', 'basın kiti indir', 'klasörü ziple', 'şifreli zip',
  ],
};
