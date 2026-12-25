import { maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Video call', tr: 'Görüntülü görüşme' },
  topic: 'Contact',
  sectors: ['core'],
  words: { en: ['video', 'video camera'], tr: ['kamera', 'dijital bayi', 'canlı görüşme'] },
  aliases: { sfSymbols: ['video'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5.4, 13.6, 13.2), p)],
    solid: [
      path(
        [
          [17.2, 10.4, 0.3],
          [22, 7, 0.4],
          [22, 17, 0.4],
          [17.2, 13.6, 0.3],
        ],
        maxRadius(p, 1.6),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'video call', 'video camera', 'video chat', 'camcorder', 'video conference', 'online meeting',
    'live video', 'video meeting', 'turn on camera', 'remote meeting', 'join call',
    'see each other on screen', 'face to face online', 'virtual appointment', 'record a clip',
    'remote consultation', 'go live', 'webcam', 'telehealth visit', 'film it', 'talk on camera',
    'virtual showroom', 'join meeting',
  ],
  tr: [
    'görüntülü görüşme', 'görüntülü arama', 'video görüşme', 'canlı görüşme', 'video kamera',
    'kamerayı aç', 'online görüşme', 'yüz yüze konuş', 'görüntülü toplantı', 'dijital bayi',
    'video', 'video izle', 'kamera kaydı', 'video konferans', 'online randevu',
    'birbirimizi görerek konuşalım', 'uzaktan görüşelim', 'ekrandan toplantı',
    'karşımdakini görmek istiyorum', 'uzaktan danışmanlık', 'canlı yayın aç', 'film çeken alet',
    'kameralı konuşma', 'evden randevu', 'temsilciyle yüz yüze ekranda', 'video çek', 'klip',
    'uzaktan ürünü göster', 'telekonferans', 'canlı bağlan', 'toplantıya katıl',
  ],
};
