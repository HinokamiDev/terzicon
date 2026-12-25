import { path } from '#draw';

export const about = {
  name: { en: 'File type', tr: 'Dosya türü' },
  topic: 'Time and documents',
  sectors: ['software'],
  words: {
    en: ['file format', 'file extension', 'text file', 'font file'],
    tr: ['dosya biçimi', 'dosya uzantısı', 'metin dosyası', 'yazı tipi dosyası'],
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
    details: ['M8.6 10.6H15.4M12 10.6V17.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'what kind of file', 'page with a letter t', 'supported formats', 'allowed file types',
    'accepted formats', 'choose a format', 'plain text file', 'txt', 'typeface file',
    'change file format', 'convert to another format', 'unsupported file', 'unknown extension',
    'filter by type', 'save as type', 'upload format', 'wrong file format', 'cannot open this file',
    'jpg or png', 'letters after the dot', 'paper with a big t', 'mime type', 'ttf', 'otf',
    'which files can i upload', 'file kind', 'document type', 'what opens this',
  ],
  tr: [
    'bu ne dosyası', 'hangi formatta', 'dosya formatı', 'uzantısı ne', 'desteklenen formatlar',
    'kabul edilen dosyalar', 'üstünde t harfi olan sayfa', 'düz metin dosyası', 'txt',
    'font dosyası', 'formatı değiştir', 'başka formata çevir', 'desteklenmeyen dosya',
    'türüne göre filtrele', 'farklı türde kaydet', 'bilinmeyen uzantı',
    'dosya açılmıyor türü yanlış', 'bu dosyayı ne açar', 'jpg mi png mi', 'word mü pdf mi',
    'sonundaki nokta neydi', 'noktadan sonraki harfler', 'sayfada büyük t',
    'üstünde harf olan kağıt', 'doc', 'hangi tür yükleyebilirim', 'dosya cinsi', 'uzantıyı göster',
    'mime türü', 'evrak türü seçimi',
  ],
};
