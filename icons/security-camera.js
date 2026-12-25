import { capInset, circle, evenRadius, line, path, round } from '#draw';

export const about = {
  name: { en: 'Security camera', tr: 'Güvenlik kamerası' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['cctv', 'surveillance', 'monitoring'],
    tr: ['kamera kaydı', 'izleme', 'gözetleme', 'kayıt altında'],
  },
  aliases: { sfSymbols: ['web.camera'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 3],
          [21.6, 7.8],
          [19.8, 14.2],
          [2.2, 9.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    dots: [circle(16.6, 9.9, 1.4)],
    lines: [
      line(
        [
          [8.6, 11.6],
          [8.6, 17.4],
          [3 + p.weight / 2, 17.4],
        ],
        evenRadius(p, 1),
      ),
      `M${round(2 + p.weight / 2)} ${round(13.4 + capInset(p))}V${round(21.6 - capInset(p))}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'security cam', 'camera on the wall', 'camera on ceiling', 'video surveillance',
    'monitored 24 7', 'you are being watched', 'watch my home', 'home security', 'burglar',
    'theft prevention', 'ip camera', 'nanny cam', 'baby monitor', 'camera footage', 'recorded area',
    'cctv in operation', 'spy camera', 'outdoor camera', 'secure building', 'keep watch',
    'property monitoring',
  ],
  tr: [
    'kameralar', 'kamera sistemi', 'kamera görüntüsü', 'tavandaki kamera', 'duvara asılı kamera',
    'köşedeki kamera', '7 24 izleniyor', 'bu alan kamerayla izlenmektedir', 'gizli kamera',
    'kapı kamerası', 'ev kamerası', 'bebek kamerası', 'ip kamera', 'hırsızlık önleme',
    'hırsıza karşı', 'evimi uzaktan izle', 'dükkânımı izlemek istiyorum', 'alarm sistemi',
    'güvenli bina', 'güvenli site', 'ev güvenliği', 'canlı izleme', 'bizi mi izliyorlar', 'mobese',
    'bekçi yerine',
  ],
};
