import { capInset, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Flamingo', tr: 'Flamingo' },
  topic: 'Weather and nature',
  sectors: ['travel', 'fashion', 'baby'],
  words: {
    en: ['pink bird', 'wading bird', 'tropical bird'],
    tr: ['pembe kuş', 'allı turna', 'tropik kuş'],
  },
};

/** Curled neck, bent beak, one leg. */
export function draw(p) {
  const foot = round(22 - p.weight / 2);
  return {
    body: [
      'M9.4 12.2C10.8 9.6 13.2 8.8 16 9C19 9.2 21 10.4 22.2 12.8C20 15.2 17.4 16 14.4 15.8C11.4 15.6 8.6 14.8 9.4 12.2z',
    ],
    solid: [
      'M6.8 1.6C9 1.6 10.2 2.8 9.8 4.8C8.2 4.5 7.2 4.8 6.6 5.6C6.4 7.2 5.4 8.6 3.6 9.2C2.4 7.4 2.2 4.8 3.4 3.2C4.2 2 5.4 1.6 6.8 1.6z',
    ],
    lines: [
      'M6.4 2.9C10.6 2.4 11.4 5.6 9.4 7.8C7 10.2 5 13.6 10 13.6',
      `M13.8 15V${foot}H${round(11.2 + capInset(p) * 0.6)}`,
    ],
    fineLines: [
      line(
        [
          [17.6, 15],
          [20, 17.2],
          [14, 19],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'flamingo', 'pink bird', 'one leg bird', 'long legs', 'tropical bird', 'flamboyant',
    'wading bird', 'summer vibes', 'curved neck', 'lagoon bird', 'flamingos', 'pink flamingo',
    'stands on one leg', 'pool float', 'salt lake bird', 'lawn flamingo', 'tropical party',
    'pink feathers', 'stands in shallow water', 's shaped neck', 'skinny legs', 'miami style',
    'inflatable pool toy', 'eats shrimp', 'pink and tall', 'florida bird', 'balancing on one leg',
    'summer party theme',
  ],
  tr: [
    'flamingo', 'pembe kuş', 'tek ayak üstünde kuş', 'uzun bacaklı pembe', 'tropik kuş pembe',
    'göl kuşu', 'gösterişli pembe', 'yaz teması', 'pembe tüylü kuş', 'kıvrık boyunlu',
    'pembe bacaklar', 'tatil havası', 'flamingolar', 'sulak alan kuşu', 'allı turna',
    'tuz gölündeki kuş', 'tek bacak duran', 'flamingo deniz yatağı', 'uzun ince bacaklı kuş',
    'tek ayakta duran', 'boynu s şeklinde', 'suda yürüyen pembe', 'izmir gediz deltası',
    'havuz şişme oyuncağı', 'miami havası', 'uzun boyunlu pembe', 'pembe ince bacak',
    'karides yiyen kuş', 'yaz partisi', 'sığ suda duran kuş', 'ince bacaklı',
    'kırmızı gagalı pembe',
  ],
};
