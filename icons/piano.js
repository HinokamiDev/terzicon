import { noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Piano', tr: 'Piyano' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['music instrument', 'keys', 'music lesson'],
    tr: ['org', 'müzik aleti', 'enstrüman', 'tuşlu çalgı'],
  },
  aliases: { sfSymbols: ['pianokeys'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 4, 20, 16), p)],
    details: ['M8.7 12V20M15.3 12V20'],
    dots: [
      path(
        [
          [7, 4],
          [10.4, 4],
          [10.4, 13],
          [7, 13],
        ],
        noRadius(p),
      ),
      path(
        [
          [13.6, 4],
          [17, 4],
          [17, 13],
          [13.6, 13],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'learn to play', 'music class for kids', 'black and white keys', 'grand piano', 'upright piano',
    'digital piano', 'piano teacher', 'classical music', 'recital', 'musical instruments',
    'played with fingers', 'conservatory', 'piano', 'keys', 'piano keys', 'keyboard instrument',
    'musician', 'music lessons', 'instrument', 'pianist', 'play piano', 'midi keys',
  ],
  tr: [
    'çalmayı öğrenmek istiyorum', 'çocuğuma müzik kursu', 'siyah beyaz basılan',
    'parmakla çalınan büyük alet', 'konservatuvar', 'kuyruklu piyano', 'duvar piyanosu',
    'dijital piyano', 'piyano kursu', 'klasik müzik', 'müzik enstrümanları', 'resital', 'akort',
    'nota', 'piyano hocası', 'piyano', 'piyano tuşları', 'org', 'klavyeli çalgı', 'müzik aleti',
    'siyah beyaz tuşlar', 'synthesizer', 'müzik dersi', 'konser', 'beste yap', 'piyanist',
    'enstrüman', 'çalgı çalmak', 'organ',
  ],
};
