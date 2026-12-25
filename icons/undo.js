import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Undo', tr: 'Geri al' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['revert', 'take back last change', 'go back a step'],
    tr: ['son işlemi geri al', 'yaptığımı geri al', 'önceki hâline döndür'],
  },
  aliases: {
    sfSymbols: ['arrow.uturn.backward', 'arrow.uturn.left'],
    lucide: ['undo-2', 'arrow-back-up'],
  },
};

export function draw(p) {
  const x = round(2.4 + tipInset(p));
  return {
    lines: [
      line(
        [
          [x + 5, 3.4],
          [x, 8.4],
          [x + 5, 13.4],
        ],
        noRadius(p),
      ),
      `M${round(x + 0.4)} 8.4H15A5.7 5.7 0 0 1 15 19.8H${round(7 + capInset(p))}`,
    ],
  };
}

export const options = { accent: 'lines 0' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'undo last action', 'i made a mistake', 'oops', 'deleted by accident', 'bring it back',
    'cancel last change', 'roll back', 'rollback', 'restore previous', 'reverse',
    'counterclockwise arrow', 'arrow curving left', 'undo delete', 'undo send', 'step back',
    'didnt mean to do that', 'put it back', 'previous state', 'wrong click',
  ],
  tr: [
    'yanlış yaptım', 'yanlışlıkla sildim', 'sildiğimi geri getir', 'eski hâline getir',
    'bir adım geri', 'son değişikliği iptal et', 'vazgeç', 'vazgeçtim', 'düzeltmeyi geri al',
    'sola dönen ok', 'geriye kıvrılan ok', 'hata yaptım', 'elim çarptı', 'istemeden bastım',
    'silmeyi geri al', 'değişikliği iptal', 'eskisi daha iyiydi', 'işlemi geri çevir',
    'az önceki hâli', 'geri sar', 'baştaki gibi olsun', 'gönderimi geri al', 'bozdum düzelt',
    'yaptığım silinsin', 'ctrl z', 'önceki adıma dön',
  ],
};
