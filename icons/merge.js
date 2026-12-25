import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Merge', tr: 'Birleştir' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['combine', 'join', 'unify'],
    tr: ['tek yapma', 'bir araya getir', 'iki yol birleşir', 'hesapları birleştir'],
  },
  aliases: { sfSymbols: ['arrow.merge', 'arrow.trianglehead.merge'] },
};

export function draw(p) {
  const y = round(22 - tipInset(p));
  return {
    lines: [
      `M5 ${round(2 + capInset(p))}V5C5 10.6 12 10.4 12 16V${round(y - 0.4)}`,
      `M19 ${round(2 + capInset(p))}V5C19 10.6 12 10.4 12 16`,
      line(
        [
          [7.6, y - 4.4],
          [12, y],
          [16.4, y - 4.4],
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
    'merge', 'merge branches', 'merge duplicates', 'combine files', 'merge cells',
    'two lines into one', 'lines joining', 'junction', 'merge accounts', 'pull changes into main',
    'consolidate', 'fuse', 'merge layers', 'make it one', 'roads merging', 'combine orders',
    'join together', 'accept merge', 'dedupe records', 'merge arrows',
  ],
  tr: [
    'birleştirme', 'birleşsin', 'tek parça yap', 'iki dosyayı birleştir', 'kayıtları birleştir',
    'çift kayıtları tekle', 'mükerrer müşteriyi birleştir', 'hücreleri birleştir',
    'iki kolu bir ol', 'yukarı giden birleşen çizgiler', 'yol birleşimi', 'katılma noktası',
    'dalları birleştir', 'kod birleştirme', 'değişiklikleri ana dala al', 'bir potada topla',
    'iki şeyi tek yap', 'ayrı ayrı olanları topla', 'siparişleri birleştir', 'şeritler daralıyor',
    'kaynaştır', 'harmanla', 'katmanları birleştir', 'tek hesap olsun',
    'birleştirme isteğini onayla', 'ekle ve tekleştir',
  ],
};
