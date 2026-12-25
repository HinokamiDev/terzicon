import { line, maxRadius } from '#draw';

export const about = {
  name: { en: 'Check', tr: 'Onay' },
  label: { en: 'Confirm', tr: 'Onayla' },
  hint: { en: 'Chosen or accepted.', tr: 'Seçildi ya da kabul edildi.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['checkmark', 'done', 'success', 'verified badge', 'confirm'],
    tr: ['tik', 'tamamlandı', 'doğrulanmış'],
  },
  aliases: { sfSymbols: ['checkmark'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        p.roundCaps
          ? [
              [4.8, 12.6],
              [9.6, 17.4],
              [19.2, 7],
            ]
          : [
              [4.2, 12.2],
              [9.6, 17.6],
              [19.8, 6.6],
            ],
        maxRadius(p, 0.8),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'check', 'checkmark', 'tick', 'approved', 'selected', 'correct', 'yes', 'ok', 'verified',
    'accept', 'confirm', 'done', 'valid', 'thats right', 'i agree with that', 'included', 'got it',
    'yep', 'teacher mark', 'right answer', 'this one is chosen', 'feature available', 'good to go',
    'affirmative', 'ticked',
  ],
  tr: [
    'onay', 'tik', 'onay işareti', 'kabul', 'seçildi', 'doğru', 'evet', 'olur', 'işaretlendi',
    'tik işareti', 'doğrulanmış', 'uygun', 'kontrol edildi', 'yeşil tik', 'geçerli', 'aynen öyle',
    'bunu seçtim', 'mutabıkım', 'var dahil', 'özellik mevcut', 'okudum', 'kabul ettim',
    'oldu işareti', 'doğru cevap', 'öğretmenin attığı işaret', 'okey', 'tamamdır seçili',
    'evet bunu', 'bu seçenek açık', 'pakete dahil', 'yapıldı',
  ],
};
