import { line } from '#draw';

export const about = {
  name: { en: 'Full screen', tr: 'Tam ekran' },
  hint: { en: 'The image fills the whole screen.', tr: 'Görsel bütün ekranı kaplıyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: { en: ['fullscreen', 'expand'], tr: ['ekranı kapla', 'genişlet'] },
  aliases: { sfSymbols: ['arrow.up.left.and.arrow.down.right'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = 2.4 + half;
  const b = 21.6 - half;
  return {
    lines: [
      line(
        [
          [a, 8.6],
          [a, a],
          [8.6, a],
        ],
        p,
      ),
      line(
        [
          [15.4, a],
          [b, a],
          [b, 8.6],
        ],
        p,
      ),
      line(
        [
          [b, 15.4],
          [b, b],
          [15.4, b],
        ],
        p,
      ),
      line(
        [
          [8.6, b],
          [a, b],
          [a, 15.4],
        ],
        p,
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'full screen', 'fullscreen', 'maximize', 'expand view', 'enter fullscreen', 'full size',
    'four corners', 'maximise window', 'theatre mode', 'expand image', 'fill screen',
    'corner arrows', 'video is too small', 'watch it big', 'cover the whole screen',
    'hide everything else', 'presentation mode', 'go big', 'cinema view', 'edge to edge',
    'make it fill', 'immersive view', 'brackets in corners', 'use entire display',
  ],
  tr: [
    'tam ekran', 'ekranı kapla', 'tam ekran yap', 'büyük göster', 'ekrana yay', 'dört köşe oku',
    'tam ekrana geç', 'videoyu tam ekran izle', 'genişlet görseli', 'sinema modu',
    'çerçeve köşeleri', 'pencereyi büyüt', 'kocaman aç', 'ekranı doldur', 'video küçük kalıyor',
    'köşelere doğru açılan', 'telefonda yatay izle', 'kenarlardaki yazılar gitsin',
    'büyük izlemek istiyorum', 'filmi büyük aç', 'sadece resim kalsın', 'ekran boydan boya',
    'köşe parantezleri', 'sunum modu', 'kutunun dört ucu', 'görüntüyü sonuna kadar aç',
    'küçük pencere istemiyorum', 'ekran dolusu izle', 'resmi ekrana sığdır büyük', 'bütün ekran',
  ],
};
