import { circle } from '#draw';

export const about = {
  name: { en: 'Radio button', tr: 'Tek seçim' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['single choice', 'option button', 'pick one', 'empty circle', 'choose one'],
    tr: ['yuvarlak seçim', 'seçenek düğmesi', 'birini seç', 'içi boş daire'],
  },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    selected: {
      dots: [circle(12, 12, 3.7)],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'radio input', 'radio', 'select one', 'only one answer', 'one option only',
    'multiple choice question', 'circle with dot', 'dot in circle', 'round checkbox',
    'selected option', 'either or', 'yes or no', 'choose your option', 'form control',
    'poll option', 'pick your answer', 'unselected circle', 'payment option', 'make a choice',
    'exclusive option', 'bubble to fill in',
  ],
  tr: [
    'yalnız birini seç', 'sadece bir tane seçilir', 'tekli seçim', 'tek şık',
    'şıklardan birini işaretle', 'çoktan seçmeli', 'anket seçeneği', 'yuvarlak kutucuk',
    'içi dolu nokta', 'ortası noktalı daire', 'daire içinde nokta', 'yuvarlak düğme', 'ya o ya bu',
    'birini tercih et', 'seçili seçenek', 'ödeme yöntemi seçimi', 'kargo seçimi', 'adres seçimi',
    'cinsiyet seçimi', 'evet mi hayır mı', 'seçim yap', 'tercihini yap', 'şık işaretle',
    'bir seçenek işaretle', 'form seçeneği', 'seçilmemiş yuvarlak',
  ],
};
