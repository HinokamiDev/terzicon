import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Elevator', tr: 'Asansör' },
  topic: 'Stores and places',
  sectors: ['travel'],
  words: {
    en: ['lift', 'floor', 'go up and down floors'],
    tr: ['kat', 'asansörlü bina', 'yukarı aşağı kat'],
  },
  aliases: { sfSymbols: ['arrow.up.arrow.down.square'] },
};

export function draw(p) {
  return {
    body: [path(rect(4, 2, 16, 20), p)],
    dots: [
      path(
        [
          [12, 5.6],
          [15.8, 10.6],
          [8.2, 10.6],
        ],
        evenRadius(p, 0.6),
      ),
      path(
        [
          [12, 18.4],
          [8.2, 13.4],
          [15.8, 13.4],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'which floor are you on', 'cant climb stairs', 'pushchair access', 'wheelchair access upstairs',
    'box that goes up', 'up and down arrows', 'go upstairs', 'go downstairs', 'no stairs',
    'building amenities', 'freight elevator', 'ground floor', 'elevator', 'floor', 'going up',
    'going down', 'call lift', 'accessibility', 'building lift', 'service elevator',
    'step free access', 'has elevator', 'floors',
  ],
  tr: [
    'kaçıncı kattasınız', 'dizim ağrıyor çıkamam', 'bebek arabasıyla nasıl çıkarım',
    'tekerlekli sandalye ile çıkış', 'üst kata nasıl çıkarım', 'kutu içinde kat değiştirme',
    'yukarı aşağı oklu kapı', 'yük kaldırma', 'mağazada kaçıncı kat', 'otoparktan yukarı',
    'bina özellikleri', 'eşya asansörü', 'merdivensiz ulaşım', 'katlar', 'asansör', 'lift',
    'kata çıkmak', 'kat düğmesi', 'yukarı aşağı', 'asansör çağır', 'merdiven istemiyorum',
    'engelli asansörü', 'bina asansörü', 'otel asansörü', 'katlar arası', 'asansör var mı',
    'erişilebilir giriş', 'asansörlü bina', 'yük asansörü',
  ],
};
