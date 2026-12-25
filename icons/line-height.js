import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Line height', tr: 'Satır aralığı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['line spacing', 'leading', 'row spacing'],
    tr: ['satır arası', 'satır boşluğu', 'satır mesafesi'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const [a, b] = [round(2 + tipInset(p)), round(22 - tipInset(p))];
  return {
    lines: [
      `M6 ${a}V${b}`,
      line(
        [
          [2.6, a + 3.4],
          [6, a],
          [9.4, a + 3.4],
        ],
        noRadius(p),
      ),
      line(
        [
          [2.6, b - 3.4],
          [6, b],
          [9.4, b - 3.4],
        ],
        noRadius(p),
      ),
      ...[4, 12, 20].map((y) => `M${round(13 + c)} ${y}H${round(22 - c)}`),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'space between lines', 'lines too close', 'increase line spacing', 'double spacing',
    'single spacing', 'text line distance', 'paragraph line height', 'make text airy',
    'vertical text spacing', 'arrow next to lines', 'adjust leading', 'one and a half spacing',
    'text is too tight', 'readable text spacing', 'type settings line', 'i keep losing my line',
    'lines are overlapping', 'essay double spaced', 'thesis formatting spacing',
    'squeeze lines to fit page', 'let the text breathe', 'up down arrow beside text',
    'vertical rhythm', 'cramped paragraph', 'spread lines apart', 'interline',
  ],
  tr: [
    'satırlar arası boşluk', 'satırlar çok sıkışık', 'satır aralığını aç', 'satır aralığını artır',
    'çift satır aralığı', 'tek satır aralığı', 'bir buçuk aralık', 'satırları uzaklaştır',
    'metni ferahlat', 'yazı sıkışık duruyor', 'satırların yanında ok', 'metin yüksekliği ayarı',
    'paragraf satır aralığı', 'satırları aç', 'satırları sıklaştır', 'yazılar üst üste binmiş',
    'satırlar birbirine girmiş', 'gözüm satırı kaçırıyor', 'ödevde bir buçuk aralık',
    'tez yazım aralığı', 'satırlar arasını genişlet', 'dikey yazı aralığı',
    'okurken satır atlıyorum', 'yazıyı seyrelt', 'sayfaya sığsın diye satır daralt',
    'yukarı aşağı ok ve satırlar', 'satırlar arası nefes', 'mısralar arası boşluk',
  ],
};
