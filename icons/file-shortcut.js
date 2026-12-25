import { line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'File shortcut', tr: 'Dosya kısayolu' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['file alias', 'shortcut to file', 'linked file', 'symlink'],
    tr: ['dosya bağlantısı', 'belge kısayolu', 'bağlı dosya', 'sembolik bağ'],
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
    details: [
      'M8.4 17.4V15.8A3.8 3.8 0 0 1 12.2 12H15.4',
      line(
        [
          [12.8, 9.2],
          [15.6, 12],
          [12.8, 14.8],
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
    'create a shortcut', 'page with curved arrow', 'jump to file', 'go to file',
    'points to another file', 'open original file', 'show original', 'file reference',
    'desktop shortcut', 'quick access to document', 'pin to desktop', 'send to desktop',
    'redirected file', 'move this file', 'forward a document', 'broken shortcut',
    'cant find the file', 'link to a document', 'paper with an arrow', 'open file location',
    'file i use a lot', 'target file missing', 'one click document', 'make alias',
    'just a link to it', 'soft link', 'path to file',
  ],
  tr: [
    'kısayol oluştur', 'kısayol', 'masaüstüne kısayol', 'içinde ok olan sayfa', 'kıvrık oklu belge',
    'asıl dosyaya git', 'dosyaya git', 'dosyanın aslını aç', 'başka dosyayı gösteren',
    'belgeye hızlı erişim', 'masaüstüne gönder', 'dosyayı yönlendir', 'belgeyi ilet',
    'dosyayı taşı', 'kısayolu sil', 'çabuk aç', 'dosyanın yerini bulamıyorum',
    'dosyayı uzun uzun aramayayım', 'şortkat', 'okla işaretli evrak', 'simlink',
    'belge linki oluştur', 'kopyası değil yolu', 'kısa yoldan aç', 'dosya konumunu aç',
    'belgenin adresi', 'sık açtığım dosya', 'bir tıkla belge', 'kısayol bozuk',
    'hedef dosya bulunamadı', 'takma adlı dosya',
  ],
};
