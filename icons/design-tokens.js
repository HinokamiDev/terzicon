import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Design tokens', tr: 'Tasarım değişkenleri' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['design variables', 'style variables', 'theme tokens'],
    tr: ['tasarım jetonları', 'stil değişkenleri', 'tasarım token'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const c = capInset(p);
  return {
    // A color, a corner and a size, each with its name next to it.
    solid: [circle(4.8, 4.8, 2.8), path(rect(2.2, 16.8, 5.2, 5.2), evenRadius(p, 0.8))],
    lines: [
      `M${round(2.2 + half)} ${round(15 - c)}V${round(12.8 + half)}A3.6 3.6 0 0 1 ${round(5.8 + half)} ${round(9.2 + half)}H${round(8.2 - c)}`,
      ...[4.8, 12, 19.4].map(
        (y) => `M${round(11.4 + c)} ${y}H${round((y === 12 ? 18.4 : 22) - c)}`,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'color variables', 'radius variables', 'spacing variables', 'token list', 'variables panel',
    'theme values', 'named styles', 'style dictionary', 'css variables', 'brand variables',
    'semantic colors', 'shared styles', 'design system values', 'light and dark values',
    'global styles', 'brand colors list', 'change all colors at once', 'style guide values',
    'hex codes', 'figma variables', 'color names in code', 'inconsistent colors',
    'dark theme values', 'design to code values', 'hand off to developers', 'font size scale',
    'single source of styles',
  ],
  tr: [
    'renk değişkenleri', 'köşe değişkenleri', 'değişken listesi', 'değişkenler paneli',
    'tema değerleri', 'ortak stiller', 'css değişkenleri', 'marka değişkenleri',
    'tasarım sistemi değerleri', 'adlandırılmış renkler', 'stil kütüphanesi', 'boşluk değerleri',
    'tasarım tokenları', 'renk ve köşe listesi', 'temaya göre değişen değerler',
    'renk her sayfada farklı çıkıyor', 'bütün renkleri tek seferde değiştir',
    'kurumsal renk kodları', 'hex kodları', 'sabit değerler', 'dizayn token',
    'marka renkleri nerede', 'stil rehberi', 'figma değişkenleri', 'renk ölçü yazı ayarları',
    'karanlık tema renkleri', 'tasarım dili değerleri', 'punto ve boşluk tanımı',
    'adı olan renkler', 'tasarımdan koda aktar',
  ],
};
