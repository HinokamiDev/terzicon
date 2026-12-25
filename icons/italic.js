import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Italic', tr: 'İtalik' },
  topic: 'Software and work',
  sectors: ['software'],
  words: { en: ['slanted text', 'italic text'], tr: ['eğik yazı', 'yana yatık yazı'] },
  aliases: { sfSymbols: ['italic'] },
};

export function draw(p) {
  return {
    lines: [
      `M${round(9.4 + capInset(p))} ${round(3 + p.weight / 2)}H${round(19 - capInset(p))}M${round(5 + capInset(p))} ${round(21 - p.weight / 2)}H${round(14.6 - capInset(p))}`,
      'M14.4 4L9.6 20',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'letter i', 'slanted letter', 'slanted i', 'leaning text', 'tilted text', 'sloped text',
    'make it italic', 'italicize', 'oblique', 'cursive looking', 'book title style', 'quote style',
    'light emphasis', 'text style', 'font style', 'ctrl i', 'tilt the letters', 'lean right',
    'foreign word style', 'not upright',
  ],
  tr: [
    'yatık yazı', 'yan yazı', 'yatık harf', 'eğik harf', 'eğik i harfi', 'yazıyı eğ',
    'yazıyı yatır', 'italik yap', 'sağa yatık', 'el yazısı gibi eğik', 'alıntı yazısı',
    'kitap adı böyle yazılır', 'yabancı sözcük böyle yazılır', 'hafif vurgu', 'metin biçimi',
    'yazı stili', 'eğri yazı', 'yan duran yazı', 'zarif yazı', 'ince eğik yazı', 'seçili yazıyı eğ',
    'devrik yazı', 'yazar notu', 'dipnot yazısı', 'düz durmasın',
  ],
};
