import { circle, evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Image', tr: 'Resim' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['picture', 'photo', 'gallery', 'upload photo', 'thumbnail'],
    tr: ['görsel', 'fotoğraf', 'galeri', 'fotoğraf yükle', 'ürün görseli'],
  },
  aliases: { sfSymbols: ['photo'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3.4, 20, 17.2), p)],
    dots: [circle(8, 9, p.simple ? 1.8 : 1.9)],
    details: [
      line(
        [
          [2, 19],
          [8.6, 13.6],
          [12, 16.4],
          [16.4, 11.4],
          [22, 16.6],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3, underSign: { details: ['M2 19L8.6 13.6L12.4 16.8'] } };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'photograph', 'image placeholder', 'picture frame', 'mountain and sun', 'insert image',
    'add photo', 'browse photos', 'cover image', 'snapshot', 'screenshot', 'media file',
    'photo album', 'view all photos', 'my pictures', 'what does it look like',
    'choose from camera roll', 'broken image', 'missing image', 'product photo', 'image upload',
  ],
  tr: [
    'foto', 'albüm', 'fotoğraf ekle', 'resim ekle', 'görsel seç', 'dağ ve güneş',
    'çerçeveli manzara', 'fotoğraf kutusu', 'kapak görseli', 'profil fotoğrafı', 'ekran görüntüsü',
    'resmi büyüt', 'resimlere bak', 'ürünün fotoğrafını göreyim', 'çektiğim fotoğraflar',
    'fotoğraf boş', 'görsel yüklenmedi', 'telefondan fotoğraf seç', 'bana resmini göster',
    'neye benziyor', 'tablo gibi çerçeve', 'foto galeri', 'bizden kareler', 'tüm fotoğrafları gör',
    'medya dosyası', 'jpg',
  ],
};
