import { capInset, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Bed', tr: 'Yatak' },
  topic: 'Home and electronics',
  sectors: ['home', 'travel'],
  words: {
    en: ['bedroom', 'room', 'sleep', 'guest room'],
    tr: ['oda', 'yatak odası', 'uyku', 'konaklama', 'misafir odası'],
  },
  aliases: { sfSymbols: ['bed.double'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 11.4],
          [22, 11.4],
          [22, 17.6, 0],
          [2, 17.6, 0],
        ],
        evenRadius(p, 2),
      ),
    ],
    lines: [
      `M${2 + half} ${round(4 + capInset(p))}V${round(20.4 - capInset(p))}`,
      `M${22 - half} 13.4V${round(20.4 - capInset(p))}`,
    ],
    solid: [path(rect(5.6, 6.4, 7, 3.4), evenRadius(p, 1.4))],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'so tired', 'where to sleep', 'double room', 'twin beds', 'single room', 'king size',
    'extra bed', 'thing you sleep on', 'good night sleep', 'sleeps four', 'bed linen', 'inpatient',
    'bed', 'sleep', 'bedroom', 'hotel room', 'accommodation', 'lodging', 'rest', 'mattress',
    'furniture', 'bedding', 'overnight stay', 'sleep mode', 'number of beds',
  ],
  tr: [
    'çok yorgunum', 'uykum var', 'nerede yatacağız', 'kaç kişilik oda', 'çift kişilik yatak',
    'tek kişilik oda', 'ek yatak', 'yatılı', 'üstünde uyunan', 'döşek', 'somya', 'başlıklı yatak',
    'ev tekstili', 'yorgan çarşaf', 'yatılı hasta', 'yatak', 'karyola', 'uyku', 'uyumak istiyorum',
    'otel odası', 'yatak odası', 'konaklama', 'dinlenme', 'gece kalacak yer', 'yastıklı yatak',
    'oda ayırt', 'yatak sayısı', 'mobilya', 'nevresim', 'uyku modu',
  ],
};
