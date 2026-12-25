import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Split', tr: 'Böl' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['divide', 'fork', 'separate', 'branch off'],
    tr: ['ikiye ayır', 'yol ayrımı', 'ayrıl', 'parçala'],
  },
  aliases: { sfSymbols: ['arrow.branch'] },
};

export function draw(p) {
  const y = round(2 + tipInset(p));
  return {
    lines: [
      `M12 ${round(22 - capInset(p))}V18C12 12 6 12.4 6 7V${round(y + 0.4)}`,
      `M12 18C12 12 18 12.4 18 7V${round(y + 0.4)}`,
      line(
        [
          [3 + tipInset(p) * 0.4, y + 3.2],
          [6, y],
          [9 - tipInset(p) * 0.3, y + 3.2],
        ],
        noRadius(p),
      ),
      line(
        [
          [15 + tipInset(p) * 0.3, y + 3.2],
          [18, y],
          [21 - tipInset(p) * 0.4, y + 3.2],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'split in two', 'split arrows', 'fork in the road', 'branch', 'create branch', 'split bill',
    'split payment', 'split order', 'split file', 'break apart', 'one into two', 'diverge',
    'y shaped arrows', 'go separate ways', 'split clip', 'segment', 'divide into groups',
    'separate items', 'forking path', 'arrows splitting up',
  ],
  tr: [
    'yol çatalı', 'ikiye böl', 'parçalara ayır', 'iki yöne ayrılan ok', 'çatallanan yol',
    'dallanma', 'hesabı ayrı ayrı yapalım', 'ödemeyi parçalara böl', 'siparişi böl', 'dosyayı böl',
    'tek şeyi iki yap', 'yolları ayır', 'iki kola ayrıl', 'kayıt ikiye ayrılsın', 'dal oluştur',
    'kopyayı ayır kendim devam edeyim', 'klip kes ikiye', 'ortadan ayır', 'seçenekler çatallanıyor',
    'ayrıştır', 'hisseyi paylaştır', 'gruplara ayır', 'yukarı doğru ayrılan iki ok', 'bölüştür',
    'y şeklinde ok', 'farklı yönlere gitsin',
  ],
};
