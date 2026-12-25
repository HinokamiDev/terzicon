import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Lesson', tr: 'Ders' },
  topic: 'School and science',
  sectors: ['software', 'education'],
  words: {
    en: ['teacher', 'class', 'course', 'training', 'webinar'],
    tr: ['öğretmen', 'eğitim ver', 'canlı ders', 'kurs', 'seminer'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2.6, 20, 14.8), evenRadius(p, 2.4))],
    details: [p.simple ? 'M6.4 8H11.4' : 'M6.4 7.4H14M6.4 11.6H9.4'],
    solid: [
      circle(16.4, 13, 2.7),
      path(
        [
          [11, 22, 0.4],
          [11, 17, { radius: 3.6 }],
          [21.8, 17, { radius: 3.6 }],
          [21.8, 22, 0.4],
        ],
        evenRadius(p, 1.4),
      ),
    ],
    // Room for the person, in one piece.
    gap: [
      'M9.4 24V19.4C9.4 17 10.6 15.8 12.3 15.4V13A4.1 4.1 0 0 1 20.5 13V15.4C22.4 15.8 24 17 24 19.4V24z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'join class', 'book a lesson', 'person at a blackboard', 'whiteboard', 'learn from an expert',
    'teach me', 'lecture', 'workshop', 'tutorial', 'our courses', 'lesson plan',
    'sign up for a course', 'teacher', 'instructor', 'lecturer', 'professor', 'tutor', 'educator',
    'trainer', 'faculty', 'classroom', 'private lessons', 'coach', 'school teacher',
  ],
  tr: [
    'derse gir', 'derse katıl', 'konu anlatımı', 'ders anlatımı', 'tahtada anlatan kişi',
    'kara tahta', 'kursa yazıl', 'eğitim almak istiyorum', 'ders programı', 'bana öğretir misin',
    'matematiği anlamıyorum', 'eğitimlerimiz', 'sunum yapan kişi', 'muallim', 'atölye', 'öğretmen',
    'hoca', 'eğitmen', 'öğretim görevlisi', 'profesör', 'akademisyen', 'ders veren', 'ders anlatan',
    'tahta başında', 'kurs hocası', 'özel ders', 'okul', 'eğitimci', 'öğretmenim',
  ],
};
