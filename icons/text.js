import { capInset, line, noRadius, round } from '#draw';

export const about = {
  name: { en: 'Text', tr: 'Yazı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['font', 'typeface', 'add text', 'letter', 'text size'],
    tr: ['yazı tipi', 'metin ekle', 'harf', 'yazı boyutu'],
  },
  aliases: { sfSymbols: ['textformat'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      line(
        [
          [3.4 + half, 7.8],
          [3.4 + half, 3 + half],
          [20.6 - half, 3 + half],
          [20.6 - half, 7.8],
        ],
        noRadius(p),
      ),
      `M12 ${3 + half}V${21 - half}`,
      `M${round(8 + capInset(p))} ${21 - half}H${round(16 - capInset(p))}`,
    ],
  };
}

export const options = { accent: 'lines 0' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'type', 'letter t', 'capital t', 'text tool', 'text box', 'write something', 'type here',
    'insert text', 'typography', 'characters', 'font size', 'change font', 'larger text',
    'text too small', 'make text bigger', 'custom text', 'personalised text', 'add a caption',
    'add heading', 'wording', 'lettering',
  ],
  tr: [
    'metin', 'büyük t harfi', 't harfi', 'metin kutusu', 'metin aracı', 'yazı yaz', 'yazı ekle',
    'buraya yaz', 'üstüne yazı yaz', 'isim yazdır', 'ürüne yazı yazdır', 'kişiye özel yazı',
    'yazı büyüklüğü', 'yazılar çok küçük', 'yazıyı büyüt', 'yazı karakteri', 'harf boyu',
    'tipografi', 'harfler', 'başlık ekle', 'yazı stili seç', 'okuyamıyorum yazılar ufak', 'punto',
    'yazı rengi', 'fotoğrafın üstüne yazı', 'karakter',
  ],
};
