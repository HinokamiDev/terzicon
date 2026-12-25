import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Align center', tr: 'Ortala' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['align centre', 'center text', 'centered'],
    tr: ['yazıyı ortala', 'ortaya hizala'],
  },
  aliases: { sfSymbols: ['text.aligncenter'] },
};

export function draw(p) {
  return {
    lines: [
      [4.6, 2.6],
      [9.5, 6.6],
      [14.5, 2.6],
      [19.4, 6.6],
    ].map(([y, a]) => `M${round(a + capInset(p))} ${y}H${round(24 - a - capInset(p))}`),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'align middle', 'align text center', 'text align center', 'center alignment', 'center it',
    'put in the middle', 'middle', 'centre title', 'center heading', 'lines in the middle',
    'equal space both sides', 'symmetrical text', 'centered text', 'move text to center',
    'like an invitation', 'poem layout', 'text is off center', 'justify center',
    'middle of the page', 'centre text',
  ],
  tr: [
    'ortala yazıyı', 'ortalı', 'ortalanmış yazı', 'ortalı metin', 'ortada dursun',
    'yazı tam ortada olsun', 'sayfanın ortasına al', 'başlığı ortala', 'iki yandan eşit',
    'iki yanı eşit boşluk', 'uzun kısa çizgiler ortada', 'şiir gibi ortalı', 'davetiye yazısı gibi',
    'ortadan hizala', 'merkeze al', 'merkezle', 'merkez hizalama', 'yazı bir yana kaymış',
    'simetrik yazı', 'metni ortaya al', 'orta hiza', 'logoyu ortala', 'ortalı başlık',
    'yazıyı merkeze çek',
  ],
};
