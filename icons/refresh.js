import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Refresh', tr: 'Yenile' },
  hint: { en: 'The page or list is refreshed.', tr: 'Sayfa ya da liste tazeleniyor.' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['reload', 'update', 'buy again', 'repeat', 'retry', 'refurbished'],
    tr: ['güncelle', 'tekrar satın al', 'tekrarla', 'yenilenmiş', 'tekrar dene'],
  },
  aliases: { sfSymbols: ['arrow.clockwise', 'arrow.trianglehead.clockwise'] },
};

export function draw(p) {
  return {
    lines: [
      'M19.9 9.4A8.5 8.5 0 1 0 20.2 14.4',
      line(
        [
          [20.5, 4],
          [20.3, 9.6],
          [14.8, 9.4],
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
    'refresh', 'reload', 'retry', 'sync', 'update list', 'try again', 'circular arrows', 'repeat',
    'buy again', 'reset', 'reload page', 'loop', 'page is stuck', 'not loading', 'show the latest',
    'one more time', 'old info showing', 'do it again', 'check for new', 'arrow in a circle',
    'order same again', 'restart', 'renew', 'out of date',
  ],
  tr: [
    'yenile', 'tazele', 'tekrar yükle', 'sayfayı yenile', 'yeniden dene', 'güncel halini getir',
    'dairesel oklar', 'tekrarla', 'tekrar satın al', 'listeyi güncelle', 'sıfırla', 'eşitle',
    'dönen oklar', 'baştan yükle', 'sayfa açılmadı', 'dondu kaldı', 'eski bilgiyi gösteriyor',
    'bir daha dene', 'yeni gelen var mı bak', 'güncel değil', 'takıldı', 'son durumu getir',
    'çember çizen ok', 'aynısını yine sipariş et', 'tekrar dene', 'otomatik ödeme yenilensin',
    'başa sar', 'devridaim', 'senkronize et', 'bir kez daha',
  ],
};
