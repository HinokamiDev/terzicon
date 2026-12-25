import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Binary', tr: 'İkili kod' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['binary code', 'zeros and ones', 'bits', 'machine code'],
    tr: ['ikili sayı', 'sıfır bir', 'bit', 'makine kodu'],
  },
};

export function draw(p) {
  const c = capInset(p);
  const h = p.weight / 2;
  const zero = (x, y) =>
    `M${round(x + h)} ${round(y + 3.6)}A${round(3.4 - h)} ${round(3.6 - h)} 0 0 1 ${round(x + 6.8 - h)} ${round(y + 3.6)}V${round(y + 5.4)}A${round(3.4 - h)} ${round(3.6 - h)} 0 0 1 ${round(x + h)} ${round(y + 5.4)}z`;
  const one = (x, y) =>
    `M${x} ${round(y + 2.4)}L${round(x + 3)} ${round(y + h)}V${round(y + 9 - c)}`;
  return { lines: [zero(3, 2), one(15, 2), one(4.4, 13), zero(14.2, 13)] };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'binary', 'zero one', '0101', 'ones and zeros', 'computer language', 'bits and bytes',
    'raw data', 'binary file', 'base two', 'digital data', 'low level code', 'binary number',
    'encoding', 'computer science', 'hacker numbers', 'data stream', 'what computers read',
    'matrix rain', 'on and off', '1 0 1 0', 'true false digits', 'decimal to binary', 'byte',
    'convert to base two', 'hacker screen', 'nerdy numbers',
  ],
  tr: [
    'ikilik sistem', 'sıfırlar ve birler', 'sıfır ve bir', '0101', 'bilgisayar dili', 'ikili dosya',
    'ham veri', 'dijital veri', 'bit bayt', 'ikili sayı sistemi', 'iki tabanı', 'kodlama',
    'sayısal veri', 'bilgisayar bilimi', 'derlenmiş dosya', 'veri akışı',
    'bilgisayarın anladığı dil', 'matrix yazısı', 'matriks', 'bir sıfır yan yana',
    'açık kapalı var yok', 'bayneri', 'hekır ekranı', 'yazılımcı sayıları',
    'on tabanından ikiye çevir', 'onluktan ikiliğe', 'düşük seviye dil', 'exe dosyası',
    'bilişim dersi',
  ],
};
