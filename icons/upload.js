import { line, noRadius, tray } from '#draw';

export const about = {
  name: { en: 'Upload', tr: 'Yükle' },
  hint: { en: 'A file goes to the site.', tr: 'Dosya siteye gidiyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: { en: ['export'], tr: ['dosya yükle', 'gönder'] },
};

export function draw(p) {
  return {
    lines: [
      tray(p),
      `M12 ${p.roundCaps ? 3 + p.weight * 0.4 : 2 + p.weight * 0.7}V15.4`,
      line(
        [
          [6.9, 8],
          [12, 2 + p.weight * 0.71],
          [17.1, 8],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'upload', 'upload file', 'arrow up', 'send file', 'attach file', 'import file', 'upload photo',
    'export', 'choose file', 'submit a file', 'upload arrow', 'add from device',
    'drag and drop files', 'put my file here', 'send us your file', 'browse files',
    'share a photo from phone', 'add attachment', 'upload receipt', 'push to cloud',
    'post a picture', 'submit your resume', 'transfer to site', 'drop file here',
  ],
  tr: [
    'yükle', 'dosya yükle', 'yukarı ok', 'dosya gönder', 'fotoğraf yükle', 'dosya ekle',
    'karşıya yükle', 'sisteme yükle', 'resim yükle', 'cihazdan seç', 'belgemi göndereceğim',
    'yükleme', 'dışa aktar', 'tepsiden yukarı ok', 'bilgisayarımdaki dosyayı at',
    'fotoğrafı siteye koy', 'belge yollamak istiyorum', 'dekontu göndereyim', 'evrakı buraya bırak',
    'sürükleyip bırak', 'dosyanızı seçin', 'içeri al', 'telefondan fotoğraf at',
    'dosyayı nereden atacağım', 'resmi buraya ekle', 'buluta gönder', 'çizgiden yukarı çıkan ok',
    'galeriden ekle', 'videoyu paylaşıma koy', 'özgeçmiş gönder',
  ],
};
