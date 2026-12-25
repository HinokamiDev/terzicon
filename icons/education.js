import { line, path, round } from '#draw';

export const about = {
  name: { en: 'Education', tr: 'Eğitim' },
  topic: 'Home and electronics',
  sectors: ['books', 'education'],
  words: { en: ['course', 'school', 'graduation'], tr: ['eğitimler', 'kurs', 'okul', 'mezuniyet'] },
  aliases: { sfSymbols: ['graduationcap'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      ((d) =>
        path(
          [
            [12, 2.8, 0.3],
            [22 + d, 8.6, 0.3],
            [12, 14.4, 0.3],
            [2 - d, 8.6, 0.3],
          ],
          p,
        ))(p.roundCaps ? 0.6 : 0),
    ],
    lines: [
      !p.sharp
        ? `M5.8 12.4V16.6C5.8 19 8.4 ${round(21.6 - half)} 12 ${round(21.6 - half)}S18.2 19 18.2 16.6V12.4`
        : line(
            [
              [5.8, 11.6],
              [5.8, 18.4],
              [12, 21.6 - half],
              [18.2, 18.4],
              [18.2, 11.6],
            ],
            p,
          ),
      ...(p.simple ? [] : [`M${round(22 - half * 0.9)} 9.2V15.6`]),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'education', 'graduation cap', 'school', 'course', 'learning', 'training', 'student',
    'university', 'academy', 'lessons', 'mortarboard', 'tutorial', 'learn something new',
    'square hat with tassel', 'enroll in a class', 'take a class', 'college', 'certificate program',
    'scholarship', 'classroom', 'studies', 'i want to learn', 'graduate hat', 'teach me', 'degree',
    'graduate', 'academic', 'student discount', 'education level',
  ],
  tr: [
    'eğitim', 'mezuniyet kepi', 'kep', 'okul', 'kurs', 'ders', 'eğitimler', 'öğrenim', 'öğrenci',
    'diploma', 'üniversite', 'bir şey öğrenmek istiyorum', 'akademi', 'mezuniyet', 'püsküllü şapka',
    'seminer', 'tahsil', 'mektep', 'talebe', 'kendimi geliştirmek istiyorum', 'sertifika programı',
    'online dersler', 'mezun olunca atılan şapka', 'diploma töreni şapkası',
    'kursa yazılmak istiyorum', 'okul bilgileri', 'öğretmen', 'sınıf', 'lise', 'fakülte', 'dersane',
    'burs', 'öğretim', 'okul bitirmek', 'yüksek lisans', 'öğrenci indirimi', 'eğitim durumu',
    'akademik', 'mezun oldum',
  ],
};
