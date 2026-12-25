import { round } from '#draw';

export const about = {
  name: { en: 'Bold', tr: 'Kalın yazı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['bold text', 'thick text', 'strong'],
    tr: ['koyu yazı', 'yazıyı kalınlaştır', 'vurgulu yazı'],
  },
  aliases: { sfSymbols: ['bold'] },
};

export function draw(p) {
  const e = p.weight * 0.65;
  return {
    lines: [
      `M${round(5.6 + e)} ${round(3 + e * 0.75)}H12.6A3.9 3.9 0 0 1 12.6 11.6H${round(5.6 + e)}zM${round(5.6 + e)} 11.6H13.6A4.3 4.3 0 0 1 13.6 ${round(21 - e * 0.75)}H${round(5.6 + e)}z`,
    ],
  };
}

export const options = { accent: 'none', maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'letter b', 'b button', 'heavy text', 'darker text', 'make it bold', 'make text stand out',
    'emphasize', 'emphasis', 'font weight', 'boldface', 'thicker letters', 'highlight word',
    'text formatting', 'format text', 'important text', 'ctrl b', 'heavy font', 'text too thin',
    'bolden', 'strong emphasis',
  ],
  tr: [
    'kalın', 'kalın harf', 'kalın b harfi', 'bold yap', 'koyu yap', 'yazıyı koyulaştır',
    'belirgin yazı', 'daha kalın olsun', 'dikkat çeksin', 'öne çıkan yazı', 'bu kelimeyi vurgula',
    'tok yazı', 'siyah harf', 'yazı silik kalmış', 'önemli kısmı belirt', 'başlığı belirginleştir',
    'metin biçimlendir', 'yazı biçimi', 'seçili yazıyı kalın yap', 'göze batsın', 'dolgun harfler',
    'ağır yazı', 'yazı incecik kaldı', 'koyu harf',
  ],
};
