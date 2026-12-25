import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Superscript', tr: 'Üst simge' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['raised text', 'exponent', 'to the power of', 'x squared'],
    tr: ['üs', 'üslü sayı', 'x kare', 'üste yazılan küçük rakam'],
  },
};

export function draw(p) {
  const c = capInset(p) * 0.7;
  return {
    lines: [
      `M${round(2.2 + c)} ${round(8.6 + c)}L${round(13 - c)} ${round(21.8 - c)}M${round(13 - c)} ${round(8.6 + c)}L${round(2.2 + c)} ${round(21.8 - c)}`,
      'M16.2 5.2A2.4 2.4 0 0 1 20.9 5.8C20.9 8 16.2 8.9 16.2 11.3H21.2',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'superscript', 'small number above', 'squared', 'cubed', 'to the power of', 'little two on top',
    'square meter sign', 'footnote number', 'raise text', 'raised letter', 'tiny number at the top',
    'exponent button', 'math formula', 'write m2', 'x2', 'text above the line', 'ordinal letters',
    'reference number', 'how to type small two', 'type squared symbol', 'ten to the ninth',
    'number on the shoulder', 'tm mark style', 'add a footnote', 'citation number',
    'scientific notation', '1st 2nd 3rd', 'sup tag', 'little number up high', 'raised to a power',
  ],
  tr: [
    'üst simge', 'üssü', 'karesi', 'küpü', 'metrekare işareti', 'm2 nasıl yazılır',
    'üstteki küçük iki', 'küçük rakam yukarıda', 'dipnot numarası', 'üs olarak yaz', 'iks kare',
    'sayının kuvveti', 'metreküp yaz', 'harfi yukarı al', 'matematik formülü',
    'yukarıya küçük yazı', 'üst karakter', 'kaynak numarası', 'küçük iki nasıl yazılır',
    'm kare yazamıyorum', 'x üzeri iki', 'iki üssü üç', 'on üzeri', 'harfin omzundaki rakam',
    'sağ üstte minik sayı', 'üs alma', 'kare alma', 'santimetrekare', 'sup', 'tm yazısı',
    'dipnot ekle', 'atıf numarası', 'bilimsel gösterim', 'wordde üst yazı',
  ],
};
