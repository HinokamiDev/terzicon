import { capInset, evenRadius, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Spell check', tr: 'Yazım denetimi' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['spelling', 'spell checker', 'proofread', 'grammar check'],
    tr: ['yazım kontrolü', 'imla kontrolü', 'imla denetimi', 'yazım yanlışı'],
  },
};

export function draw(p) {
  const e = capInset(p) * 0.6;
  return {
    lines: [
      line(
        [
          [round(2.4 + e), round(14.4 - e)],
          [8, 3],
          [round(13.6 - e), round(14.4 - e)],
        ],
        evenRadius(p, 0.4),
      ),
      'M4.6 10.4H11.4',
      line(
        [
          [10.4, 17.4],
          [14, 21],
          [21.2, 11.4],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'check spelling', 'check my grammar', 'typo', 'find typos', 'spelling mistakes',
    'letter with a check', 'correct my text', 'autocorrect', 'misspelled word',
    'is this spelled right', 'writing assistant', 'proofreading', 'fix my writing',
    'dictionary check', 'text looks correct', 'spelling and grammar', 'review the text',
    'red underline', 'letters with a tick', 'fix spelling mistakes', 'did i spell right',
    'grammarly', 'abc with checkmark', 'wrong letters', 'find writing errors', 'check the wording',
  ],
  tr: [
    'yazım hatası', 'imla hatası', 'yazım kuralları', 'imlası doğru mu', 'bu nasıl yazılır',
    'dil bilgisi kontrolü', 'metni düzelt', 'harf ve onay', 'otomatik düzeltme', 'yanlış yazılmış',
    'metni kontrol et', 'yazı doğru mu', 'redaksiyon', 'düzelti', 'tashih', 'noktalama kontrolü',
    'hatasız yazı', 'altı kırmızı çizili kelime', 'harf hatası', 'yanlış yazılan kelime',
    'doğru yazılışı', 'tdk', 'harfin yanında tik', 'yazıyı kontrol et', 'doğru mu yazdım',
    'düzeltmen', 'yanlış harfleri bulan', 'abc altında tik', 'yazıdaki hatayı bul',
    'kelimeyi doğru yazmak',
  ],
};
