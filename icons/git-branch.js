import { circle } from '#draw';

export const about = {
  name: { en: 'Git branch', tr: 'Sürüm dalı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['branch', 'version', 'merge', 'version control'],
    tr: ['sürüm', 'kod dalı', 'birleştir', 'sürüm kontrolü'],
  },
  aliases: { sfSymbols: ['arrow.triangle.branch', 'arrow.trianglehead.branch'] },
};

export function draw() {
  return {
    body: [circle(6.4, 5.2, 3.2), circle(6.4, 18.8, 3.2), circle(17.6, 7.2, 3.2)],
    lines: ['M6.4 8V16', 'M17.6 10A5 5 0 0 1 12.6 15H6.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'new branch', 'fork', 'pull request', 'repository', 'repo', 'source code', 'source control',
    'code version', 'split path', 'fork in the road', 'dots connected by lines', 'diverge',
    'parallel version', 'feature branch', 'commit history', 'merge changes',
    'try without breaking code', 'open source', 'create branch',
  ],
  tr: [
    'dallanma', 'git', 'çatallanma', 'ayrılan yol', 'yol ayrımı', 'ayrılan çizgi',
    'noktalı çizgiler', 'yeni dal aç', 'kod deposu', 'kaynak kodu', 'sürüm geçmişi',
    'sürüm yönetimi', 'yazılım sürümü', 'kodun kopyası', 'ayrı bir kopyada çalış',
    'değişiklikleri birleştir', 'koda katkı', 'ana daldan ayrıl', 'paralel çalışma', 'ayrı sürüm',
    'geliştirme dalı', 'kodu bozmadan dene', 'iki yola ayrılan', 'geliştirici sayfası',
    'açık kaynak kod', 'versiyon',
  ],
};
