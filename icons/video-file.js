import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Video file', tr: 'Video dosyası' },
  topic: 'Time and documents',
  sectors: ['software', 'electronics'],
  words: {
    en: ['movie file', 'clip file', 'mp4', 'video attachment'],
    tr: ['film dosyası', 'klip dosyası', 'mp4', 'video eki'],
  },
};

export function draw(p) {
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
    dots: [
      path(
        [
          [9, 9],
          [16.2, 13.4],
          [9, 17.8],
        ],
        evenRadius(p, 1),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'file with a play button', 'page with a triangle', 'mov file', 'avi file', 'recorded video',
    'recording file', 'save the video', 'attached video', 'video format', 'export video',
    'raw footage', 'screen recording file', 'video document', 'upload a clip', 'play this file',
    'media file', 'video wont open', 'video too big to send', 'send clip from my phone', 'mkv',
    'mpeg', 'wmv', 'wedding video', 'add a video', 'unsupported video format', 'rendered video',
    'paper with play symbol', 'camera recording',
  ],
  tr: [
    'oynat işareti olan sayfa', 'üçgenli sayfa', 'mov dosyası', 'avi dosyası', 'kaydedilen video',
    'çekim dosyası', 'videoyu kaydet', 'ekteki video', 'video biçimi', 'videoyu dışa aktar',
    'ham görüntü', 'ekran kaydı dosyası', 'klip yükle', 'bu dosyayı oynat', 'medya dosyası',
    'video olarak indir', 'telefondaki videoyu göndereceğim', 'video açılmıyor',
    'video çok büyük yüklenmiyor', 'kameradan aktardığım kayıt', 'köşesi kıvrık sayfada oynatma',
    'düğün videosu', 'tanıtım filmini indir', 'videoyu maille yolla',
    'video formatı desteklenmiyor', 'görüntü kaydı', 'kurgudan çıkan dosya', 'video ekle',
  ],
};
