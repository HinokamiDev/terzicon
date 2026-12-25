import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Fast forward', tr: 'İleri sar' },
  topic: 'Sound and video',
  sectors: ['electronics', 'books'],
  words: {
    en: ['skip ahead', 'forward 30 seconds', 'jump ahead'],
    tr: ['ileriye sar', '30 saniye ileri', '10 saniye ileri'],
  },
};

const triangle = (p, tip, back) =>
  path(
    [
      [back, 4.2],
      [tip, 12],
      [back, 19.8],
    ],
    evenRadius(p, 1.3),
  );

export function draw(p) {
  return { body: [triangle(p, 22, 12.6), triangle(p, 11.4, 2)] };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fast forward', 'forward 10 seconds', 'forward 15 seconds', 'skip intro', 'skip the ads',
    'jump forward', 'two triangles right', 'scrub forward', 'skip this part', 'speed through',
    'seek forward', 'get to the point', 'skip a few seconds', 'move ahead in the video',
    'intro is too long', 'get past the commercials', 'jump to the good part',
    'button on the remote', 'ffwd', 'play at double speed', 'skip recap', 'wind the tape on',
    'hurry it up', 'ten seconds later',
  ],
  tr: [
    'ileri sar', 'ileriye al', '15 saniye ileri', '5 saniye ileri', 'birkaç saniye ileri',
    'jeneriği geç', 'reklamı geç', 'burayı geç', 'sağa iki üçgen', 'videoyu ileri al',
    'podcasti ileri al', 'sona doğru sar', 'sıkıcı yeri atla', 'ileriye atla',
    'başı çok uzun geçeyim', 'reklam çıktı atlayayım', 'güzel yerine geleyim', 'çift ok sağa',
    'kumandadaki hızlı geçme tuşu', 'kaseti sarmak', 'forvard', 'hızlı oynat', 'iki kat hız',
    'introyu atla', 'özeti atla', 'filmin sonuna gel', 'maçın golüne git', 'on saniye atla',
    'yana bakan çift üçgen',
  ],
};
