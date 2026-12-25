import { circle, path, round } from '#draw';

export const about = {
  name: { en: 'Camera', tr: 'Kamera' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: { en: ['photo', 'image', 'picture'], tr: ['fotoğraf'] },
  aliases: { sfSymbols: ['camera'] },
};

export function draw(p) {
  // The lens keeps clear of the bottom, however heavy the line is.
  const lens = round(Math.min(3.8, 6.7 - p.weight * 1.45));
  return {
    body: [
      path(
        [
          [2, 6.4],
          [7, 6.4, 0.3],
          [8.8, 3.4, 0.6],
          [15.2, 3.4, 0.6],
          [17, 6.4, 0.3],
          [22, 6.4],
          [22, 20.4],
          [2, 20.4],
        ],
        p,
      ),
    ],
    details: [circle(12, 12.6, lens)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'camera', 'photo', 'take a picture', 'photography', 'photo camera', 'picture', 'snapshot',
    'image', 'shoot', 'profile photo', 'gallery', 'say cheese', 'capture the moment', 'megapixels',
    'photographer', 'shutter', 'take a shot', 'pics', 'photo shoot', 'scan with my phone',
    'photos of product', 'portrait',
  ],
  tr: [
    'kamera', 'fotoğraf makinesi', 'fotoğraf', 'foto çek', 'resim çek', 'fotoğraf ekle', 'lens',
    'objektif', 'resim', 'görsel', 'galeri', 'profil fotoğrafı', 'anı yakala', 'fotoğrafçılık',
    'selfie', 'kamerayla çek', 'selfi', 'hatıra kalsın', 'deklanşör', 'fotoğraf yükleyeceğim yer',
    'düğünümüze fotoğrafçı', 'çekim yap', 'makinenin objektifi', 'ürünü çekip göster',
    'kare yakala', 'foto', 'görüntüyü sabitle', 'kaç megapiksel', 'poz ver', 'pozlar', 'vesikalık',
    'çekmek istiyorum',
  ],
};
