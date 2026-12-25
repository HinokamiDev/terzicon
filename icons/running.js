import { capInset, circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Running', tr: 'Koşu' },
  topic: 'Health',
  sectors: ['fashion', 'logistics', 'health'],
  words: {
    en: ['runner', 'jogging', 'sprint', 'in a hurry'],
    tr: ['koşan kişi', 'koşu ayakkabısı', 'hızlı kurye', 'acele', 'spor yap'],
  },
  aliases: { sfSymbols: ['figure.run'] },
};

export function draw(p) {
  return {
    solid: [circle(15.6, 4.1, 2.1)],
    lines: [
      line(
        [
          [13.4, 8.2],
          [10.4, 13.6],
          [14.6, 16.4],
          [13.4, 22 - capInset(p)],
        ],
        evenRadius(p, 0.8),
      ),
      line(
        [
          [10.4, 13.6],
          [8.4, 18],
          [3 + capInset(p), 18],
        ],
        evenRadius(p, 0.8),
      ),
      line(
        [
          [6 + capInset(p) * 0.5, 11.6],
          [8.2, 7.8],
          [13.4, 8.2],
          [16, 11.8],
          [20 - capInset(p), 11.2],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'run', 'running person', 'jog', 'marathon', 'race', 'athletics', 'workout', 'exercise',
    'cardio', 'fitness activity', 'track my run', 'how far did i run', 'i am late', 'hurry up',
    'rush', 'figure running', 'morning run', 'training', 'sport activity', 'active lifestyle',
    'dash',
  ],
  tr: [
    'koşu', 'koşmak', 'koşuya çıktım', 'koşan adam', 'koşan insan', 'depar', 'maraton',
    'yarışa katıl', 'tempolu koşu', 'sabah koşusu', 'antrenman', 'egzersiz', 'fitness', 'kardiyo',
    'adım ve mesafe takibi', 'kaç kilometre koştum', 'acelem var', 'yetişmem lazım',
    'hemen çıkıyorum', 'fırla', 'atletizm', 'spor salonu aktivitesi', 'spor ürünleri koşu',
    'hareketli yaşam', 'kaçıyor gibi figür', 'hızlı hareket', 'yola koyul',
  ],
};
