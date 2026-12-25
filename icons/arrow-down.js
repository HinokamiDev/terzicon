import { line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Arrow down', tr: 'Aşağı ok' },
  hint: { en: 'Goes down, or a value went down.', tr: 'Aşağı iniliyor ya da değer düştü.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['go down', 'scroll down', 'more below', 'long down arrow', 'decrease'],
    tr: ['saplı aşağı ok', 'aşağı kaydır', 'sayfanın devamı aşağıda', 'uzun aşağı ok', 'düşüş'],
  },
  aliases: { sfSymbols: ['arrow.down'] },
};

/** Same proportions as the left and right arrows. */
export function draw(p) {
  const half = p.weight / 2;
  const t = round(24 - 3.2 - half * 1.42);
  return {
    lines: [
      `M12 ${round(p.roundCaps ? 3 + half : 3)}V${round(t - 0.4)}`,
      line(
        [
          [5.8, t - 6.2],
          [12, t],
          [18.2, t - 6.2],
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
    'arrow down', 'downward arrow', 'go down', 'move down', 'scroll to bottom', 'jump to bottom',
    'see below', 'continue below', 'next section below', 'arrow pointing down',
    'arrow with stem down', 'downwards', 'lower', 'going down', 'price drop', 'downtrend',
    'move item down', 'southward', 'take me down',
  ],
  tr: [
    'aşağı ok', 'aşağı git', 'aşağı in', 'alta geç', 'aşağı yön', 'aşağıyı gösteren ok',
    'çubuklu aşağı ok', 'dik ok aşağı bakan', 'ucu aşağıda ok', 'en alta git', 'alttaki bölüme geç',
    'devamını aşağıda gör', 'sayfanın altına inmek istiyorum', 'altta ne var', 'buradan aşağı bak',
    'düşen değer', 'fiyat düştü', 'azalma', 'gerileme', 'inişte', 'aşağı taşı', 'bir alta al',
    'sırada aşağı indir', 'güneye doğru', 'yukarıdan aşağıya',
  ],
};
