import { capInset, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Crop', tr: 'Kırp' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['crop image', 'trim', 'frame', 'cut photo'],
    tr: ['resmi kes', 'kadraj', 'fotoğrafı kırp', 'köşelerden kes'],
  },
  aliases: { sfSymbols: ['crop'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6.4, 2 + capInset(p)],
          [6.4, 17.6],
          [22 - capInset(p), 17.6],
        ],
        evenRadius(p, 1.6),
      ),
      line(
        [
          [2 + capInset(p), 6.4],
          [17.6, 6.4],
          [17.6, 22 - capInset(p)],
        ],
        evenRadius(p, 1.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cropping', 'crop tool', 'crop photo', 'cut the edges off', 'remove the borders',
    'keep only part', 'cut someone out of frame', 'make it square', 'adjust profile picture',
    'aspect ratio', 'trim image', 'two overlapping corners', 'reframe', 'resize to fit frame',
    'crop and save', 'picture cropper', 'cut down image', 'clip edges', 'framing tool',
    'zoom in and cut',
  ],
  tr: [
    'kırpma', 'kırpma aracı', 'fazlalığı at', 'kenarlarını kes', 'fotoğrafın kenarını almak',
    'resmi daralt', 'sadece bir kısmı kalsın', 'istemediğim yeri çıkar',
    'arkadaki adamı kadrajdan at', 'kare yap', 'profil fotoğrafını ayarla', 'en boy oranı',
    'görseli biç', 'kesişen iki köşe', 'iç içe iki cetvel köşesi', 'kadrajla',
    'fotoğraf çerçevesini daralt', 'resmi boyuta oturt', 'yakından kes', 'görüntüyü kırp',
    'seçili alanı bırak', 'fotoğrafı düzenle kes', 'sığmayan resmi ayarla', 'kenarlardan temizle',
    'kırp ve kaydet', 'resim kesme',
  ],
};
