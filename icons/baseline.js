import { capInset, evenRadius, ground, line, round } from '#draw';

export const about = {
  name: { en: 'Baseline', tr: 'Taban çizgisi' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['base line', 'text baseline', 'letter on a line'],
    tr: ['yazı tabanı', 'satır tabanı', 'harfin oturduğu çizgi'],
  },
};

export function draw(p) {
  // The feet of the letter stand on the line; an underline would leave air.
  const floor = 19.4;
  const c = capInset(p) * 0.8;
  const top = p.sharp ? 2.4 + p.weight * 1.4 : 2.6 + c;
  return {
    lines: [
      line(
        [
          [6, floor],
          [12, round(top)],
          [18, floor],
        ],
        evenRadius(p, 0.4),
      ),
      `M${round(8.4 + c)} 13.4H${round(15.6 - c)}`,
      ground(p, 2, 22, floor + p.weight / 2),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'baseline', 'align to baseline', 'baseline shift', 'bottom of the letters',
    'letter standing on a line', 'typography', 'typesetting', 'line the text sits on',
    'align text bottoms', 'vertical alignment of text', 'letter a on a line',
    'move text up or down', 'baseline grid', 'type anatomy', 'same text line', 'text looks uneven',
    'words not on same level', 'lined paper line', 'descender', 'x height', 'font metrics',
    'letters sitting on line', 'align mixed font sizes', 'handwriting guide line',
    'reference level', 'align first baseline', 'ruled line',
  ],
  tr: [
    'taban çizgisi', 'yazıyı tabana hizala', 'harfler aynı hizada dursun', 'çizgi üstünde a harfi',
    'tipografi', 'harfin ayağı', 'satır çizgisi', 'yazının alt hizası', 'metni aşağı yukarı kaydır',
    'dizgi', 'yazıları alttan hizala', 'harf anatomisi', 'taban hizası', 'yazı kaymış',
    'metin alt çizgide buluşsun', 'yazılar eğri duruyor', 'yazılar aynı sırada durmuyor',
    'rakam aşağıda kalmış', 'altında çizgi olan a', 'satırın zemini', 'defter çizgisi gibi',
    'güzel yazı defteri çizgisi', 'beyzlayn', 'kuyruklu harflerin sarktığı çizgi', 'font ölçüleri',
    'yazı kaydırma', 'büyük küçük yazıyı eşitle', 'hizalama çizgisi', 'başlangıç değeri',
    'referans çizgisi', 'yazıyı satıra oturt',
  ],
};
