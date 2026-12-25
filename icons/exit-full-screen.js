import { evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Exit full screen', tr: 'Tam ekrandan çık' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['exit fullscreen', 'minimize', 'shrink', 'leave full screen', 'collapse view'],
    tr: ['küçült', 'ekranı küçült', 'normal boyuta dön', 'tam ekranı kapat'],
  },
  aliases: { sfSymbols: ['arrow.down.right.and.arrow.up.left'] },
};

/** The corners look inward. */
export function draw(p) {
  const a = p.roundCaps ? 3 + p.weight / 2 : 3;
  const b = 24 - a;
  return {
    lines: [
      [
        [8.6, a],
        [8.6, 8.6],
        [a, 8.6],
      ],
      [
        [15.4, a],
        [15.4, 8.6],
        [b, 8.6],
      ],
      [
        [b, 15.4],
        [15.4, 15.4],
        [15.4, b],
      ],
      [
        [a, 15.4],
        [8.6, 15.4],
        [8.6, b],
      ],
    ].map((L) => line(L, evenRadius(p, 1.4))),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'exit full screen mode', 'back to normal size', 'make it smaller', 'restore window',
    'windowed mode', 'arrows pointing inward', 'four corners in', 'inward arrows',
    'stuck in full screen', 'how do i get out', 'escape key', 'close big view', 'compress',
    'contract', 'reduce size', 'shrink video', 'zoom out of video', 'return to page', 'minimise',
    'smaller player', 'scale down',
  ],
  tr: [
    'tam ekrandan çık', 'ekranı eski haline getir', 'büyük ekrandan çıkamıyorum',
    'her yeri kapladı', 'videoyu küçült', 'pencereye dön', 'pencere moduna geç', 'içe bakan oklar',
    'içe doğru dört köşe', 'köşeler içeri', 'ortaya bakan oklar', 'ekranı daralt',
    'görüntüyü ufalt', 'büyütmeyi geri al', 'oynatıcıyı küçült', 'sayfaya geri dön',
    'ekranı kaplamasın', 'üstteki çubuk kayboldu', 'küçük ekrana geç', 'galeriden çık',
    'haritayı küçült', 'fotoğrafı küçült', 'esc tuşu', 'sunumdan çık', 'pencereyi küçült',
    'eski boyutuna al',
  ],
};
