import { circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Webcam', tr: 'Web kamerası' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: {
    en: ['web camera', 'pc camera', 'computer camera'],
    tr: ['bilgisayar kamerası', 'usb kamera', 'pc kamerası'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [circle(12, 9.6, 7.6)],
    holes: [circle(12, 9.6, 2.9)],
    solidSelected: [circle(12, 9.6, 1.3)],
    lines: [
      line(
        [
          [7.8, 16],
          [5.4, 22 - half],
          [18.6, 22 - half],
          [16.2, 16],
        ],
        evenRadius(p, 1),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'web cam', 'camera on my computer', 'usb camera', 'camera for video calls',
    'camera for meetings', 'laptop camera', 'streaming camera', 'turn on my camera',
    'allow camera access', 'camera settings', 'online meeting camera', 'desk camera',
    'can you see me', 'camera not working', 'record myself', 'camera with a stand',
    'choose a camera', 'camera above the screen', 'zoom meeting', 'streamer gear',
    'round lens on stand', 'online class camera', 'livestream', 'turn on camera',
    'eye above laptop', 'small round camera',
  ],
  tr: [
    'webcam', 'web cam', 'görüntülü görüşme kamerası', 'toplantı kamerası', 'yayın kamerası',
    'yayıncı kamerası', 'kamerayı aç', 'kamera izni ver', 'kamera ayarları', 'kameram çalışmıyor',
    'beni görüyor musunuz', 'laptop kamerası', 'masa üstü kamera', 'online ders kamerası',
    'kendimi çekeyim', 'ayaklı küçük kamera', 'kamera seç', 'ekranın üstündeki kamera',
    'zoom toplantısı', 'görüntülü konuşma kamerası', 'yuvarlak ayaklı kamera',
    'canlı yayın kamerası', 'yayıncı ekipmanı', 'twitch yayını', 'ekrana takılan', 'kamera izni',
    'görüntülü mülakat', 'online toplantı',
  ],
};
