import { circle, line, maxRadius } from '#draw';

export const about = {
  name: { en: 'Music', tr: 'Müzik' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: { en: ['note', 'entertainment'], tr: ['nota', 'hobi ve eğlence', 'eğlence'] },
  aliases: { sfSymbols: ['music.note'] },
};

export function draw(p) {
  return {
    body: [circle(6.4, 17.8, 3.9), circle(17.6, 15.8, 3.9)],
    lines: [
      line(
        [
          [10.3 - p.weight / 2, 17.8],
          [10.3 - p.weight / 2, 5.2],
          [21.5 - p.weight / 2, 3],
          [21.5 - p.weight / 2, 15.8],
        ],
        maxRadius(p, 0.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'music', 'music note', 'song', 'melody', 'audio track', 'play music', 'tune', 'playlist',
    'musical note', 'entertainment', 'soundtrack', 'album', 'what song is this',
    'put on some tunes', 'something to listen to', 'favourite track', 'instrument', 'live band',
    'composer', 'artists', 'background tune', 'round dot with tail', 'singing', 'vinyl',
  ],
  tr: [
    'müzik', 'nota', 'şarkı', 'müzik dinle', 'melodi', 'parça çal', 'çalma listesi', 'müzik notası',
    'hobi ve eğlence', 'eğlence', 'ezgi', 'konser', 'albüm', 'şarkı açmak istiyorum',
    'bir şeyler çalsın', 'dinleyecek bir şey', 'bu şarkının adı ne', 'en sevdiğim parça',
    'enstrüman', 'kuyruklu yuvarlak işaret', 'nota kağıdı', 'canlı müzik var mı', 'beste', 'türkü',
    'kulağa hoş gelen', 'çalgı', 'arka plan müziği', 'musiki', 'plak', 'sanatçılar',
  ],
};
