import { capInset, circle, evenRadius, noRadius, path, round } from '#draw';

export const about = {
  name: { en: 'School', tr: 'Okul' },
  topic: 'School and science',
  sectors: ['baby', 'books', 'education'],
  words: {
    en: ['back to school', 'university', 'college', 'campus'],
    tr: ['okula dönüş', 'üniversite', 'kolej', 'kampüs', 'sınıf'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 11.6],
          [6.4, 11.6, 0],
          [12, 6.6, 0.6],
          [17.6, 11.6, 0],
          [22, 11.6],
          [22, 22],
          [2, 22],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    dots: [
      circle(12, 12.4, 1.6),
      path(
        [
          [10.2, 22],
          [10.2, 16.8],
          [13.8, 16.8],
          [13.8, 22],
        ],
        noRadius(p),
      ),
    ],
    lines: [`M12 7.6V${round(2 + capInset(p))}`],
    solid: [
      path(
        [
          [12, 1.8],
          [17, 3.4],
          [12, 5],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'school building', 'building with a flag', 'primary school', 'high school', 'middle school',
    'kindergarten', 'elementary school', 'academy', 'schoolhouse', 'education', 'school supplies',
    'enrol', 'enroll', 'admissions', 'where kids learn', 'find a school', 'faculty building',
    'private school', 'my kid starts school', 'schools near me',
  ],
  tr: [
    'okul binası', 'bayraklı bina', 'saatli bina', 'ilkokul', 'ortaokul', 'lise', 'anaokulu',
    'özel okul', 'mektep', 'okullar açılıyor', 'okul alışverişi', 'okul malzemeleri',
    'okul ihtiyaçları', 'okul kaydı', 'kayıt dönemi', 'öğrenci kaydı', 'çocuğum okula başlıyor',
    'okul öncesi', 'dershane', 'fakülte', 'eğitim kurumu', 'akademi', 'okulumuzu gezin',
    'hangi okula göndereyim', 'okullarımız', 'öğrenci indirimi',
  ],
};
