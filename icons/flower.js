import { around, circle, round } from '#draw';

export const about = {
  name: { en: 'Flower', tr: 'Çiçek' },
  topic: 'Weather and nature',
  sectors: ['cosmetics', 'home'],
  words: {
    en: ['daisy', 'blossom', 'send flowers', 'plant', 'spring'],
    tr: ['papatya', 'bahar', 'çiçek gönder', 'bitki', 'çiçek açmış'],
  },
};

export function draw(p) {
  const petals = around(6, (a) =>
    [12 + 6.3 * Math.cos(a + Math.PI / 6), 12 + 6.3 * Math.sin(a + Math.PI / 6)].map(round),
  );
  return {
    body: [
      'M' +
        petals[5].join(' ') +
        petals.map((q) => `A3.35 3.35 0 1 1 ${q.join(' ')}`).join('') +
        'z',
    ],
    dots: [circle(12, 12, p.simple ? 2.4 : 2.2)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mothers day', 'valentines gift', 'say sorry with flowers', 'rose', 'tulip', 'pot plant',
    'petals around a center', 'flower delivery', 'pollen', 'garden flowers', 'wreath',
    'send a bouquet', 'flower', 'blossom', 'bloom', 'spring', 'florist', 'send flowers', 'bouquet',
    'petals', 'garden', 'daisy', 'floral', 'plant',
  ],
  tr: [
    'sevgilime çiçek yollamak istiyorum', 'anneler günü', 'sevgililer günü hediyesi',
    'özür dilemek için', 'gönül almak', 'saksı', 'saksı çiçeği', 'gül', 'lale',
    'yapraklı renkli koklanan', 'polen alerjisi', 'bahçedeki çiçekler', 'demet', 'çelenk',
    'çiçek yolla', 'çiçek', 'çiçekçi', 'papatya', 'bahar', 'ilkbahar', 'çiçek gönder', 'buket',
    'taç yaprak', 'bahçe', 'çiçek açmış', 'doğal', 'çiçek siparişi', 'süs çiçeği', 'bitki',
    'çiçek kokulu',
  ],
};
