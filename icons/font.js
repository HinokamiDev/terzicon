import { capInset, circle, evenRadius, line, round } from '#draw';

export const about = {
  name: { en: 'Font', tr: 'Yazı tipi' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['typeface', 'text size', 'letter case', 'typography'],
    tr: ['büyük küçük harf', 'yazı boyutu', 'harf', 'font seç'],
  },
  aliases: { sfSymbols: ['textformat.size'], lucide: ['a-large-small', 'typography'] },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [2.9 + capInset(p) * 0.6, 20 - capInset(p) * 0.6],
          [8.2, 4.6],
          [13.5 - capInset(p) * 0.6, 20 - capInset(p) * 0.6],
        ],
        evenRadius(p, 0.4),
      ),
      'M4.8 14.6H11.2',
      circle(18, 16, round(4 - p.weight / 2)),
      `M${round(22 - p.weight / 2)} ${round(12 + capInset(p) * 0.6)}V${round(20 - capInset(p) * 0.6)}`,
    ],
  };
}

export const options = { accent: 'lines 2 3', maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'typefaces', 'change font', 'font size', 'make text bigger', 'i cannot read this',
    'letters too small', 'type settings', 'text style', 'font family', 'point size', 'serif',
    'capital and small a', 'reading size', 'accessibility text', 'lettering', 'choose typeface',
    'text appearance', 'bigger letters', 'font picker', 'zoom text',
  ],
  tr: [
    'yazı karakteri', 'yazı stili', 'fontu değiştir', 'yazıyı büyüt', 'yazıları okuyamıyorum',
    'harfler küçük kalmış', 'metin boyutu ayarı', 'büyük a küçük a', 'tipografi', 'yazı ayarları',
    'punto', 'punto büyüt', 'harf şekli', 'yazı görünümü', 'okuma boyutu', 'metin biçimi',
    'erişilebilirlik yazı', 'karakter seçimi', 'kalın ince yazı', 'el yazısı gibi olsun',
    'yazı ailesi', 'metni küçült', 'aa harfleri', 'başlık fontu', 'yazım görünümü değiştir',
    'daha okunaklı olsun',
  ],
};
