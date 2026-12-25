import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Arrow up', tr: 'Yukarı ok' },
  hint: { en: 'Goes up, or a value went up.', tr: 'Yukarı çıkılıyor ya da değer arttı.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['go up', 'up arrow', 'increase'],
    tr: ['saplı yukarı ok', 'yukarı kaydır', 'uzun yukarı ok', 'artış'],
  },
  aliases: { sfSymbols: ['arrow.up'] },
};

/** Same proportions as the left and right arrows. */
export function draw(p) {
  const half = p.weight / 2;
  const t = round(3.2 + half * 1.42);
  return {
    lines: [
      `M12 ${round(p.roundCaps ? 21 - half : 21)}V${round(t + 0.4)}`,
      line(
        [
          [5.8, t + 6.2],
          [12, t],
          [18.2, t + 6.2],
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
    'arrow up', 'upward arrow', 'move up', 'scroll to top', 'back to top', 'jump to top',
    'return to top', 'arrow pointing up', 'arrow with stem up', 'upwards', 'higher', 'going up',
    'price rise', 'uptrend', 'move item up', 'northward', 'take me up', 'previous section above',
    'long up arrow',
  ],
  tr: [
    'yukarı ok', 'yukarı çık', 'yukarı git', 'üste geç', 'yukarı yön', 'yukarıyı gösteren ok',
    'çubuklu yukarı ok', 'dik ok yukarı bakan', 'ucu yukarıda ok', 'başa dön', 'en üste çık',
    'sayfanın başına gitmek istiyorum', 'en başa al beni', 'yükseliş', 'yükselen değer',
    'fiyat arttı', 'zam geldi', 'çoğalma', 'büyüme', 'yukarı taşı', 'bir üste al',
    'sırada yukarı çıkar', 'üstteki bölüme dön', 'kuzeye doğru', 'aşağıdan yukarıya',
  ],
};
