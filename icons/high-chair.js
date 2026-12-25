import { capInset, evenRadius, line, path, rect, round } from '#draw';

export const about = {
  name: { en: 'High chair', tr: 'Mama sandalyesi' },
  topic: 'Baby and kids',
  sectors: ['baby', 'food'],
  words: {
    en: ['baby chair', 'feeding chair', 'toddler seat'],
    tr: ['bebek sandalyesi', 'yüksek sandalye', 'restoranda bebek'],
  },
};

export function draw(p) {
  const c = capInset(p);
  return {
    // The tray.
    body: [path(rect(11.2, 5.4, 10.8, 3.4), evenRadius(p, 1.4))],
    lines: [
      // Back and seat, seen from the side.
      line(
        [
          [5.6, round(2 + c)],
          [7, 12.4],
          [15.4, 12.4],
        ],
        evenRadius(p, 2.4),
      ),
      'M15.4 8V12.4',
      `M8.6 12.4L${round(4.2 + c * 0.4)} ${round(22 - c)}M14 12.4L${round(18.4 - c * 0.4)} ${round(22 - c)}`,
      `M6.6 17.8H${round(21 - c)}`,
    ],
  };
}

export const options = { accent: 'rest', maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'highchair', 'baby high seat', 'chair with a tray', 'tall baby seat', 'baby dining chair',
    'weaning chair', 'kids chair available', 'family friendly restaurant', 'where baby sits to eat',
    'booster seat', 'child seat at table', 'we have a toddler', 'folding high chair',
    'infant feeding seat', 'ask for high chair', 'baby at dinner', 'tray chair',
    'seat for little ones', 'baby friendly cafe', 'eating chair for infant',
  ],
  tr: [
    'mama koltuğu', 'bebek yemek sandalyesi', 'tepsili bebek koltuğu', 'çocuk mama sandalyesi',
    'uzun bacaklı çocuk koltuğu', 'bebeği masaya oturtmak', 'çocuklu aileler için',
    'bebek dostu mekan', 'ek gıdaya başladık', 'bebeğim otursun yemek yesin',
    'tepsisi olan sandalye', 'mama sandalyesi var mı', 'çocuk sandalyesi isteyin',
    'aile dostu restoran', 'yemekte bebek nereye oturur', 'katlanır mama sandalyesi',
    'ahşap mama sandalyesi', 'ek gıda koltuğu', 'kafede bebek imkanı', 'minikler için oturak',
    'yükseltici koltuk', 'bebeği besleme koltuğu', 'bebekle yemeğe geldik',
    'önünde masası olan koltuk', 'çocuklar için oturma', 'bebek ekipmanı',
  ],
};
