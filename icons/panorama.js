import { circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Panorama', tr: 'Panorama' },
  topic: 'Sound and video',
  sectors: ['software', 'electronics', 'travel'],
  words: {
    en: ['panoramic photo', 'wide photo', 'pano'],
    tr: ['panoramik fotoğraf', 'geniş fotoğraf', 'geniş açı'],
  },
};

export function draw(p) {
  return {
    // The bent edges of a stitched wide photo.
    body: ['M2 3C8 5.4 16 5.4 22 3V21C16 18.6 8 18.6 2 21z'],
    dots: [circle(7.6, 9, 1.7)],
    details: [
      line(
        [
          [1, 17],
          [8, 12.9],
          [11.4, 15],
          [16, 10],
          [23, 16.4],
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
    'panoramic view', 'wide angle', 'wide shot', 'landscape photo', 'stitched photo',
    'curved photo', 'take a panorama', 'sweep the camera', 'scenic view', 'view from the top',
    'wide screen photo', 'whole view in one', 'horizon', 'mountain view photo', 'virtual tour',
    'wide landscape', 'very wide picture', 'turn while shooting', 'camera mode', 'landscape shot',
    'curved picture frame', 'stretched photo', 'ultrawide', 'scenic view photo', 'pan the phone',
  ],
  tr: [
    'manzara fotoğrafı', 'panoramik görünüm', 'geniş açılı çekim', 'kavisli fotoğraf',
    'telefonu yavaşça çevir', 'manzaranın tamamı', 'tepeden manzara', 'geniş kadraj',
    'birleştirilmiş fotoğraf', 'ufuk çizgisi', 'sanal tur', 'panoramik çekim', 'uzun fotoğraf',
    'manzara çek', 'dağ manzarası', 'geniş manzara', 'panorama modu', 'manzara çekmek',
    'yatay uzun fotoğraf', 'telefonu çevirerek çekmek', 'sağdan sola çekmek',
    'kenarları kıvrık resim', 'kamera modu', 'dağ manzarası fotoğrafı', 'ultra geniş',
    'kamerayı kaydır', 'eni boyundan uzun fotoğraf', 'geniş görünüm', 'manzara modu',
    'döndürerek çekim', 'etrafını çek',
  ],
};
