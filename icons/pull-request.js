import { circle, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Pull request', tr: 'Birleştirme isteği' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['merge request', 'code review', 'propose changes', 'pr'],
    tr: ['pull request', 'değişiklik önerisi', 'kod incelemesi', 'birleştirme talebi'],
  },
};

export function draw(p) {
  const tip = round(10.2 + tipInset(p));
  return {
    body: [circle(5.4, 5.6, 3.2), circle(5.4, 18.8, 3.2), circle(18.6, 18.8, 3.2)],
    lines: [
      'M5.4 8.6V16',
      `M18.6 16V9.6A4 4 0 0 0 14.6 5.6H${tip + 0.4}`,
      line(
        [
          [tip + 3.2, 2.4],
          [tip, 5.6],
          [tip + 3.2, 8.8],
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
    'open a pull request', 'review my code', 'request to merge', 'submit changes',
    'contribute code', 'pr review', 'waiting for approval', 'two branches with an arrow',
    'branch into main', 'approve changes', 'draft pull request', 'send a patch',
    'open source contribution', 'git pull', 'compare and merge', 'merge into main',
    'nobody reviewed my pr', 'please merge my branch', 'code approval request',
    'github contribution', 'merge conflict', 'needs approval', 'ship my changes',
    'reviewers wanted', 'fork and contribute', 'ready for review', 'circles joined by arrow',
    'feature branch done',
  ],
  tr: [
    'pr aç', 'kodumu incele', 'dalı birleştirme isteği', 'değişiklik gönder', 'koda katkı yap',
    'onay bekleyen kod', 'oklu iki dal', 'ana dala al', 'değişiklikleri onayla',
    'taslak birleştirme isteği', 'yama gönder', 'açık kaynağa katkı', 'karşılaştır ve birleştir',
    'ana dala birleştir', 'kod onayı', 'kod gözden geçirme',
    'kodumu ana projeye almanızı istiyorum', 'pr açtım bakan yok', 'mörç', 'merge isteği',
    'githubda katkı', 'çakışma var birleşmiyor', 'onay ver kod', 'iş arkadaşım kodu incelesin',
    'dalımı gönderdim', 'projeye yama', 'yazılımcı onayı', 'değişikliğimi kabul edin',
    'pul rikuest', 'kod birleştirme onayı', 'iki yuvarlak bir ok',
  ],
};
