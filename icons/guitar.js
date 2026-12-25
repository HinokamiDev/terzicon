import { circle, evenRadius, path, rotatePath } from '#draw';

export const about = {
  name: { en: 'Guitar', tr: 'Gitar' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['music instrument', 'acoustic', 'play music'],
    tr: ['müzik aleti', 'çalgı', 'enstrüman', 'akustik'],
  },
  aliases: { sfSymbols: ['guitars'] },
};

export function draw(p) {
  return {
    body: [rotatePath('M8.717 12.313A5.4 5.4 0 1 0 15.283 12.313A3.8 3.8 0 1 0 8.717 12.313z', 45)],
    dots: [circle(11.2, 12.8, 1.6)],
    lines: [rotatePath('M12 6.6L12 -.2', 45)],
    solid: [
      rotatePath(
        path(
          [
            [10.2, -2],
            [13.8, -2],
            [13.8, 2],
            [10.2, 2],
          ],
          evenRadius(p, 0.6),
        ),
        45,
      ),
    ],
    details: p.simple ? null : [rotatePath('M9.8 18.6L14.2 18.6', 45)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'strum', 'learn to play music', 'six strings', 'live music', 'concert', 'music lessons',
    'music shop', 'campfire songs', 'guitar pick', 'gig', 'unplugged night', 'guitar',
    'electric guitar', 'acoustic guitar', 'bass guitar', 'strings instrument', 'play guitar',
    'rock music', 'chords', 'guitar lessons', 'guitarist', 'riff', 'band instrument',
  ],
  tr: [
    'tellerine vurulan', 'tıngırdat', 'kampta çalınan', 'müzik öğrenmek istiyorum',
    'enstrüman kursu', 'gitar kursu', 'konser', 'canlı müzik', 'akustik gece', 'saz benzeri',
    'şarkı söyle çal', 'müzik mağazası', 'pena', 'ukulele', 'serenat', 'gitar', 'elektro gitar',
    'akustik gitar', 'klasik gitar', 'telli çalgı', 'gitar çalmak', 'rock müzik', 'bas gitar',
    'gitar dersi', 'müzik aleti gitar', 'teller', 'akor', 'grup müziği', 'gitarist',
  ],
};
