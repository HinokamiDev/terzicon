import { circle, ellipse, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Blood pressure', tr: 'Tansiyon' },
  topic: 'Health',
  sectors: ['health'],
  words: {
    en: ['blood pressure monitor', 'hypertension', 'cuff'],
    tr: ['tansiyon aleti', 'tansiyon ölç', 'kan basıncı'],
  },
};

export function draw(p) {
  return {
    body: [circle(8.6, 8.6, 6.6), ellipse(2.9, 5, 0, 19, 8.4)],
    details: ['M8.4 8.6L11 5.8'],
    lines: [
      line(
        [
          [8.4, 15],
          [8.4, 21 - p.weight / 2],
          [19, 21 - p.weight / 2],
          [19, 13.4],
        ],
        { ...evenRadius(p, 3), radius: 3 },
      ),
    ],
    solid: [],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'blood pressure cuff', 'check blood pressure', 'high blood pressure', 'low blood pressure',
    'hypotension', 'bp', 'bp monitor', 'sphygmomanometer', 'arm cuff',
    'thing that squeezes your arm', 'inflating arm band', 'measure my pressure',
    'systolic and diastolic', 'pressure reading', 'track my readings', 'home health monitor',
    'vital signs', 'i feel dizzy', 'wrist monitor', 'free pressure check', 'log blood pressure',
  ],
  tr: [
    'tansiyonum yükseldi', 'tansiyonum düştü', 'yüksek tansiyon', 'düşük tansiyon', 'hipertansiyon',
    'tansiyonuma bak', 'tansiyon baktırmak', 'tansiyon takibi', 'tansiyon değerlerim',
    'büyük tansiyon küçük tansiyon', 'kola takılan şişen bant', 'kolu sıkan alet',
    'manşonlu ölçüm aleti', 'dijital tansiyon aleti', 'koldan ölçen cihaz', 'bilekten ölçen cihaz',
    'başım dönüyor ölçeyim', 'nabız ve tansiyon', 'ölçüm sonucu kaç', 'evde sağlık ölçümü',
    'tıbbi ölçüm cihazı', 'kalp damar takibi', 'hemşire tansiyon ölçsün',
    'ücretsiz tansiyon ölçümü', 'manometre kollu', 'değerlerimi kaydet',
  ],
};
