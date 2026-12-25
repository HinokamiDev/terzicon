import { evenRadius, ground, path, rect } from '#draw';

export const about = {
  name: { en: 'Online course', tr: 'Online eğitim' },
  topic: 'School and science',
  sectors: ['software', 'education'],
  words: {
    en: ['e learning', 'distance learning', 'online class'],
    tr: ['uzaktan eğitim', 'video ders', 'internetten kurs', 'eğitim portalı'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3.4, 3.4, 17.2, 13), evenRadius(p, 2))],
    lines: [ground(p, 2, 22, 20.4)],
    dots: [
      path(
        [
          [12, 5.8],
          [17.6, 8.6],
          [12, 11.4],
          [6.4, 8.6],
        ],
        evenRadius(p, 0.3),
      ),
      path(
        [
          [9.2, 11.2],
          [12, 12.6],
          [14.8, 11.2],
          [14.8, 13],
          [12, 14.4],
          [9.2, 13],
        ],
        evenRadius(p, 0.3),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'online lessons', 'live class', 'web course', 'study from home', 'learn on a computer',
    'join the lesson', 'virtual classroom', 'video training', 'my courses', 'start learning',
    'online certificate', 'academy', 'learning platform', 'recorded lectures', 'self paced',
    'remote schooling', 'enrol online', 'screen with graduation cap', 'mooc', 'tutorial videos',
  ],
  tr: [
    'online ders', 'canlı ders', 'çevrim içi kurs', 'evden ders almak', 'ekranda mezuniyet kepi',
    'bilgisayardan öğrenmek', 'derse bağlan', 'webinar', 'uzaktan okul', 'video eğitim',
    'kurslarım', 'eğitime başla', 'sertifika programı', 'internet üzerinden okumak', 'akademi',
    'öğrenme platformu', 'eğitim videoları', 'canlı yayın dersi', 'kayıtlı ders izle',
    'kendi hızında öğren', 'online sınıf', 'dijital eğitim', 'evden sertifika almak',
    'kursa kaydol', 'eğitmen videosu', 'ekrandan ders',
  ],
};
