import { circle, round } from '#draw';

export const about = {
  name: { en: 'Overlap', tr: 'Ortak nokta' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['intersection', 'venn', 'overlapping circles', 'common ground'],
    tr: ['kesişim', 'iç içe daireler', 'uyum', 'birleşim', 'ortak alan'],
  },
};

export function draw(p) {
  return {
    lines: [
      circle(8.6, 12, round(6.6 - p.weight / 2)),
      circle(15.4, 12, round(6.6 - p.weight / 2)),
    ],
    solid: ['M12 7.2A6.6 6.6 0 0 1 12 16.8A6.6 6.6 0 0 1 12 7.2z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'venn diagram', 'overlapping rings', 'two circles crossing', 'shared area', 'what we share',
    'things in common', 'similarities', 'compatibility', 'match rate', 'synergy', 'mutual benefit',
    'shared values', 'common interest', 'overlapping area', 'merge two sets', 'set theory',
    'where both meet', 'combined strengths', 'collaboration area', 'shared ground', 'blend circles',
  ],
  tr: [
    'ortak noktamız', 'ortak yön', 'kesişen daireler', 'iki daire üst üste',
    'üst üste binen halkalar', 'venn şeması', 'kesişim kümesi', 'ikisinde de olan',
    'ne kadar uyuşuyoruz', 'benzerlikler', 'neyimiz ortak', 'uyumluluk', 'eşleşme oranı',
    'iki taraf buluşuyor', 'ortak payda', 'örtüşme', 'çakışan alan', 'iş birliği alanı',
    'güçleri birleştirme', 'sinerji', 'karşılıklı fayda', 'ortak çalışma', 'ortak değerler',
    'bağlantılı konular', 'ikisini birleştir', 'katman karışımı', 'paylaşılan ilgi alanı',
  ],
};
