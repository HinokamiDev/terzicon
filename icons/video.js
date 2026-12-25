import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Video', tr: 'Video' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['video player', 'watch video', 'clip', 'videos'],
    tr: ['video oynatıcı', 'video izle', 'videolar', 'klip'],
  },
};

/** The screen of a player. A triangle alone is the button that starts it. */
export function draw(p) {
  return {
    body: [path(rect(2, 4, 20, 16), p)],
    dots: [
      path(
        [
          [9.4, 7.9],
          [16.2, 12],
          [9.4, 16.1],
        ],
        evenRadius(p, 0.9),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'video', 'watch the video', 'video gallery', 'product video', 'our videos', 'short film',
    'video clip', 'play video', 'video content', 'recorded lesson', 'video channel', 'watch now',
    'screen with a play button', 'id rather watch than read', 'show me how its done',
    'how to video', 'youtube', 'vid', 'footage', 'rectangle with triangle inside', 'video tutorial',
    'see it in action', 'testimonial videos', 'webinar replay', 'watch demo',
  ],
  tr: [
    'video', 'videoyu izle', 'video galerisi', 'ürün videosu', 'videolarımız', 'kısa video',
    'video kanalı', 'tanıtım videosu', 'video içerik', 'hemen izle', 'ekranda oynat işareti',
    'kayıttan izle', 'video bölümü', 'görüntülü anlatım', 'okumak istemiyorum izleyeyim',
    'nasıl yapılır göster', 'kurulumunu videodan izleyeyim', 'ortasında üçgen olan ekran', 'vidyo',
    'vidio', 'görüntü izle', 'film izler gibi', 'tanıtım filmimizi izleyin', 'canlandırma izle',
    'anlatımlı video', 'müşteri yorum videoları', 'ders videosu', 'çekimlerimiz',
  ],
};
