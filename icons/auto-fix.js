import { path, sparkle } from '#draw';

export const about = {
  name: { en: 'Auto fix', tr: 'Otomatik düzelt' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['automatic repair', 'quick fix', 'self repair', 'fix all'],
    tr: ['otomatik onarım', 'hızlı düzeltme', 'kendi kendine onarım', 'tümünü düzelt'],
  },
};

/** A wrench that leaves sparkles behind: it repaired itself. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [17.4, 2.4, 0.3],
          [13.9, 5.9, 0.3],
          [14.5, 9.5, 0.3],
          [18.1, 10.1, 0.3],
          [21.6, 6.6, 0.3],
          [22, 11],
          [18, 14.8],
          [13.9, 14.2, 0.3],
          [6.4, 21.7],
          [2.3, 17.6],
          [9.8, 10.1, 0.3],
          [9.2, 6],
          [13, 2],
        ],
        p,
      ),
    ],
    solid: [sparkle(5.2, 6.2, 3.8), sparkle(18.4, 19, 3)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'auto fix', 'fix it for me', 'fix automatically', 'repair automatically', 'one click fix',
    'quick fix', 'fix all problems', 'self healing', 'correct my mistakes', 'solve the errors',
    'wrench with sparkles', 'smart repair', 'clean up code', 'troubleshoot automatically',
    'fix with ai', 'repair now', 'autofix', 'patch it automatically', 'too lazy to fix manually',
    'accept suggested fix', 'sort it out yourself', 'lint fix', 'scan and repair',
    'spanner with stars', 'make the red lines disappear', 'auto correct everything', 'self fixing',
    'apply the fix',
  ],
  tr: [
    'otomatik düzelt', 'kendisi düzeltsin', 'tek tıkla onar', 'hataları düzelt', 'otomatik onar',
    'hepsini düzelt', 'sorunu kendin çöz', 'akıllı onarım', 'yapay zeka düzeltsin', 'kodu düzelt',
    'hızlı onarım', 'parıltılı anahtar', 'sorun giderici', 'yanlışları düzelt', 'otomatik tamir',
    'düzeltmeyi uygula', 'ben uğraşmayayım sen düzelt', 'bozulan yeri kendi onarsın',
    'yazım hatalarını toparla', 'tek tuşla hallet', 'kod hata veriyor düzelt', 'sihirli tamir',
    'ingiliz anahtarı ve yıldızlar', 'oto düzelt', 'önerilen düzeltmeyi kabul et',
    'elle uğraşmak istemiyorum', 'sistemi onar', 'lint hatalarını gider',
    'kendi kendini iyileştiren', 'sorunları tara ve gider', 'düzeltme önerisi',
  ],
};
