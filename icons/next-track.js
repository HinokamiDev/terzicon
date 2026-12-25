import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Next track', tr: 'Sonraki parça' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['next song', 'skip', 'skip forward'],
    tr: ['sonraki şarkı', 'sıradaki video', 'atla'],
  },
  aliases: { sfSymbols: ['forward.end.alt', 'forward.end'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 4],
          [16, 12],
          [4, 20],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    solid: [path(rect(17.8, 4, 2.8, 16), evenRadius(p, 1))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'skip song', 'skip track', 'next up', 'next episode', 'next video', 'double arrow right',
    'triangles pointing right', 'fast forward', 'i dont like this song', 'play something else',
    'change the song', 'skip intro', 'skip ad', 'up next', 'media next button', 'next chapter',
    'one track ahead', 'music player forward', 'jump to next', 'forward to next',
  ],
  tr: [
    'şarkıyı geç', 'bu şarkıyı atla', 'sıradaki şarkı', 'sıradaki', 'sonraki bölüm',
    'sonraki müzik', 'sağa bakan üçgenler', 'sağa çift ok ve çubuk', 'ileri atla', 'ileri sar',
    'bir sonraki klip', 'sonraki kayıt', 'bu şarkıyı sevmedim', 'başka şarkı çal',
    'değiştir şu şarkıyı', 'müzik çalar ileri', 'sonraki bölümü izle', 'listede ileri git',
    'sonraki dersi aç', 'reklamı geç', 'reklamı atla', 'tanıtımı atla', 'hızlı ileri',
    'introyu geç', 'bir sonraki şarkıya geç',
  ],
};
