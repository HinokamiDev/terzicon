import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Redo', tr: 'Yinele' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['do again', 'repeat last action', 'restore change'],
    tr: ['yeniden uygula', 'geri aldığımı tekrar yap', 'ileri al'],
  },
  aliases: {
    sfSymbols: ['arrow.uturn.forward', 'arrow.uturn.right'],
    lucide: ['redo-2', 'arrow-forward-up'],
  },
};

export function draw(p) {
  const x = round(2.4 + tipInset(p));
  return {
    lines: [
      line(
        [
          [24 - x - 5, 3.4],
          [24 - x, 8.4],
          [24 - x - 5, 13.4],
        ],
        noRadius(p),
      ),
      `M${round(23.6 - x)} 8.4H9A5.7 5.7 0 0 0 9 19.8H${round(17 - capInset(p))}`,
    ],
  };
}

export const options = { accent: 'lines 0' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'redo last action', 'reapply', 'undo the undo', 'step forward', 'clockwise arrow',
    'arrow curving right', 'bring change back', 'went back too far', 'redo change', 'repeat action',
    'reinstate', 'forward one step', 'next state', 'do it once more', 'apply again',
    'i undid too much', 'restore edit', 'repeat edit', 'move forward in history',
  ],
  tr: [
    'tekrar yap', 'yeniden yap', 'işlemi yinele', 'bir adım ileri', 'sağa dönen ok',
    'saat yönünde ok', 'geri almaktan vazgeçtim', 'geri almayı iptal et', 'son hâline dön',
    'değişikliği geri getir', 'yeniden getir', 'yaptığım değişiklik geri gelsin',
    'fazla geri aldım', 'bir sonraki adım', 'ileri alma', 'ctrl y', 'son işlemi tekrarla',
    'aynısını bir daha yap', 'az önceki daha iyiydi', 'son değişikliği uygula',
    'silineni yeniden sil', 'iptali geri çevir', 'düzenlemeyi yinele', 'yaptığımı kaybettim',
  ],
};
