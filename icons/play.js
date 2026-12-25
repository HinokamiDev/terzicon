import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Play', tr: 'Oynat' },
  topic: 'Sound and video',
  sectors: ['core'],
  words: {
    en: ['video', 'video player', 'start', 'watch', 'reels'],
    tr: ['başlat', 'izle', 'videolar'],
  },
  aliases: { sfSymbols: ['play'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 2.6],
          [21.4, 12],
          [5, 21.4],
        ],
        { ...p, radius: p.radius * 0.7 },
      ),
    ],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  triangle: {
    name: { en: 'Play, triangle', tr: 'Oynat, üçgen' },
    words: { en: ['play triangle'], tr: ['oynat üçgeni'] },
    draw,
  },
  circle: {
    name: { en: 'Play, circle', tr: 'Oynat, daire' },
    words: { en: ['play circle'], tr: ['daire içinde oynat'] },
    draw: (p) => ({
      body: [circle(12, 12, 10)],
      dots: [
        path(
          [
            [9.2, 6.9],
            [17.4, 12],
            [9.2, 17.1],
          ],
          evenRadius(p, 1.2),
        ),
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'play', 'play video', 'start', 'watch', 'play button', 'triangle button', 'resume',
    'start video', 'watch video', 'playback', 'run', 'play media', 'show me the video',
    'see it in action', 'hit play', 'listen now', 'watch the film', 'sideways triangle',
    'start the song', 'watch trailer', 'see how it works', 'start the clip', 'begin playback',
    'press to watch',
  ],
  tr: [
    'oynat', 'başlat', 'video oynat', 'videoyu izle', 'izle', 'play tuşu', 'üçgen düğme',
    'sağa bakan üçgen', 'videoyu başlat', 'yürüt', 'çal', 'devam ettir', 'filmi aç',
    'tanıtım videosu', 'müziği çal', 'videoyu görmek istiyorum', 'hareketli görüntüyü aç',
    'filmi başlat', 'nasıl çalıştığını izle', 'şarkıyı dinle', 'sesi dinle', 'klibi aç',
    'oynatma tuşu', 'seyret', 'fragmanı izle', 'yan yatmış üçgen', 'ürün videosu',
    'dinlemek istiyorum', 'baştan izle', 'kısa filmi seyret', 'canlı izle',
  ],
};
