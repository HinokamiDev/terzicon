import { circle, noRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Certificate', tr: 'Sertifika' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['diploma', 'authenticity', 'quality certificate', 'licence'],
    tr: ['belge', 'orijinallik belgesi', 'kalite belgesi', 'katılım belgesi'],
  },
};

export function draw(p) {
  const k = path(
    [
      [14.2, 18],
      [19, 18],
      [19, 22.4],
      [16.6, 21],
      [14.2, 22.4],
    ],
    noRadius(p),
  );
  return {
    body: [path(rect(2, 3, 20, 14.4), p)],
    gap: [circle(16.6, 15, 4.9)],
    details: ['M6 7.8H15M6 12H10.2'],
    lines: [circle(16.6, 15, round(3.5 - p.weight / 2))],
    solid: [k],
    selected: {
      lines: null,
      solid: [circle(16.6, 15, 3.5), k],
    },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'finished the course', 'paper on the wall', 'paper with a seal', 'paper with ribbon',
    'proof of authenticity', 'get my certificate', 'iso certified', 'our certificates',
    'graduation paper', 'certificate of attendance', 'warranty document',
    'professional certificate', 'certificate', 'certification', 'credential', 'award', 'license',
    'achievement', 'accreditation', 'course certificate', 'qualification', 'certified',
    'sealed document', 'completion',
  ],
  tr: [
    'bu ürün orijinal mi belgesi', 'kursu bitirdim', 'duvara asılan belge',
    'üstünde mühür olan kağıt', 'kurdeleli kağıt', 'belgemi nasıl alırım', 'garanti belgesi',
    'tse belgesi', 'iso belgesi', 'yeterlilik', 'icazet', 'şehadetname', 'takdirname',
    'belgelerimiz', 'sertifikalı ürün', 'sertifika', 'belgelendirme', 'diploma', 'başarı belgesi',
    'katılım belgesi', 'lisans belgesi', 'mühürlü belge', 'kurs belgesi', 'yetki belgesi',
    'ehliyetname', 'ödül belgesi', 'onaylı belge', 'sertifikamı indir', 'kalite belgesi',
    'mezuniyet belgesi',
  ],
};
