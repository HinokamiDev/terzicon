import { circle, evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Image file', tr: 'Görsel dosyası' },
  topic: 'Time and documents',
  sectors: ['software', 'electronics'],
  words: {
    en: ['photo file', 'picture file', 'jpg', 'png'],
    tr: ['resim dosyası', 'fotoğraf dosyası', 'jpg', 'png'],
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
    dots: [circle(9, 8.8, 1.6)],
    details: [
      line(
        [
          [2, 20],
          [8.8, 14],
          [11.4, 16.2],
          [15, 12.4],
          [22, 18.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'image document', 'picture attachment', 'attached photo', 'page with a mountain', 'webp',
    'gif file', 'svg file', 'scanned page', 'upload a picture', 'save as image', 'export as image',
    'screenshot file', 'artwork file', 'photo attachment', 'image format', 'file with a landscape',
    'jpeg', 'heic wont open', 'tiff', 'image file too large', 'pic file', 'upload passport photo',
    'press images download', 'send me the logo file', 'bitmap', 'export png', 'picture wont load',
    'photo of the receipt',
  ],
  tr: [
    'resim eki', 'ekteki fotoğraf', 'dağ resmi olan sayfa', 'webp', 'gif dosyası', 'svg dosyası',
    'taranmış sayfa', 'resim olarak kaydet', 'görsel olarak indir', 'ekran görüntüsü dosyası',
    'fotoğraf yükle', 'resim ekle', 'görsel biçimi', 'manzaralı sayfa', 'ürün görseli dosyası',
    'çizim dosyası', 'png dosyası', 'heic açılmıyor', 'resim açılmıyor', 'fotoğrafı mail ekine koy',
    'vesikalık yükle', 'kağıt üstünde manzara', 'resim çok büyük yüklenmiyor', 'foto dosyası',
    'içinde dağ güneş olan belge', 'imaj dosyası', 'logo dosyası gönder', 'görselleri indir',
    'basın görselleri', 'dekont fotoğrafı ekle',
  ],
};
