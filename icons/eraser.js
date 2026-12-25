import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Eraser', tr: 'Silgi' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['rubber', 'erase drawing', 'remove marks'],
    tr: ['çizimi sil', 'kurşun kalem silgisi', 'yazıyı sil'],
  },
  aliases: { sfSymbols: ['eraser'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [13.8, 2.6],
          [21, 9.8],
          [11.8, 19.4],
          [7.4, 19.4],
          [2.6, 14.6],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    details: ['M8.2 8.2L15.4 15.6'],
    lines: [`M9 ${round(21.4 - p.weight / 2)}H${round(21.4 - capInset(p))}`],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'eraser', 'rubber', 'erase', 'erase tool', 'rub out', 'wipe drawing', 'clear drawing',
    'eraser tool', 'pencil eraser', 'correct a mistake', 'remove strokes', 'school eraser',
    'erase background', 'i wrote it wrong', 'pink thing on a pencil', 'went over the line',
    'rub it off the paper', 'leaves crumbs', 'kneaded eraser', 'board eraser',
    'remove a person from photo', 'clean up edges', 'scrub out', 'undo the pencil mark',
  ],
  tr: [
    'silgi', 'silme lastiği', 'kalem silgisi', 'yazıyı sil', 'çizimi sil', 'silgi aracı',
    'karalamayı temizle', 'yanlışımı düzelt', 'çizdiğimi kaldır', 'okul silgisi',
    'kurşun kalem silgisi', 'leke çıkaran lastik', 'arka planı sil', 'fırça ile sil',
    'temizleme aracı', 'yanlış yazdım', 'çizgi taştı', 'kağıttan izi çıkarmak',
    'kalemin arkasındaki pembe şey', 'okul çantasındaki lastik', 'kalem kutusu malzemesi',
    'sürtünce kırıntı bırakan', 'ireyzır', 'hamur silgi', 'tahta silgisi', 'fazlalıkları sil',
    'resimden insan silme', 'iz bırakmadan yok et', 'kokulu silgi',
  ],
};
