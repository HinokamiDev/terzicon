import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Previous track', tr: 'Önceki parça' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['previous song', 'skip back', 'last track'],
    tr: ['önceki şarkı', 'bir önceki video', 'başa al'],
  },
  aliases: { sfSymbols: ['backward.end.alt', 'backward.end'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [20, 4],
          [20, 20],
          [8, 12],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    solid: [path(rect(3.4, 4, 2.8, 16), evenRadius(p, 1))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'previous', 'prev', 'prev track', 'go back a song', 'rewind', 'previous video',
    'previous episode', 'back to start', 'restart song', 'skip backward', 'double arrow left',
    'triangles pointing left', 'play the last one again', 'song before this', 'media back button',
    'start over', 'previous chapter', 'back one track', 'music player back', 'what was that song',
  ],
  tr: [
    'geri atla', 'bir önceki şarkı', 'önceki kayıt', 'önceki bölüm', 'önceki müzik',
    'sola bakan üçgenler', 'iki üçgen ve çizgi', 'sola çift ok ve çubuk', 'şarkıyı baştan çal',
    'baştan başlat', 'önceki klip', 'bir geri', 'az önceki şarkı neydi', 'biraz önceki şarkıyı aç',
    'kaçırdım başa sar', 'müzik çalar geri', 'teyp geri düğmesi', 'listede geri git',
    'önceki yayın', 'geriye sar', 'önceki dersi aç', 'videoyu başa sar', 'önceki ses', 'hızlı geri',
    'bir önceki bölümü izle',
  ],
};
