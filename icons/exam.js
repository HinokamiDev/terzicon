import { evenRadius, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Exam', tr: 'Sınav' },
  topic: 'School and science',
  sectors: ['education'],
  words: {
    en: ['test', 'grade', 'a plus', 'quiz', 'score'],
    tr: ['not', 'test sonucu', 'artı a', 'başarı notu'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3.6, 2, 16.8, 20), evenRadius(p, 2.4))],
    details: [
      line(
        [
          [7.4, 14.4],
          [10.2, 7],
          [13, 14.4],
        ],
        evenRadius(p, 0.3),
      ),
      'M8.4 12.2H12',
      'M16.2 6.2V9.8M14.4 8H18',
      'M7.4 18.2H16.6',
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'examination', 'midterm', 'final exam', 'exam paper', 'marked paper', 'my results',
    'did i pass', 'report card', 'take the test', 'mock exam', 'assessment', 'my grades',
    'full marks', 'paper with an a', 'start quiz', 'exam schedule', 'teacher gave a mark',
    'placement test', 'check your knowledge', 'homework score', 'pass or fail',
  ],
  tr: [
    'imtihan', 'yazılı', 'sınav notu', 'sınav kağıdı', 'kaç aldım', 'notumu göreceğim',
    'sınavı geçtim', 'karne', 'sınav sonuçları', 'test çöz', 'deneme sınavı', 'vize final',
    'quiz başlat', 'değerlendirme', 'puanım kaç', 'tam not', 'yıldızlı pekiyi', 'ödev notu',
    'sınava gir', 'bilgini ölç', 'sınav takvimi', 'notlarım', 'üstünde a yazan kağıt',
    'öğretmenin verdiği not', 'başarı belgesi puanı', 'seviye tespit',
  ],
};
