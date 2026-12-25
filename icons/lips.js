export const about = {
  name: { en: 'Lips', tr: 'Dudak' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'health'],
  words: {
    en: ['lip care', 'mouth', 'lip balm', 'kiss'],
    tr: ['dudak bakımı', 'dudak kremi', 'ağız', 'öpücük'],
  },
  aliases: { sfSymbols: ['mouth'] },
};

export function draw() {
  return {
    body: [
      'M2 11.6C5 8 7.2 5.8 9.4 5.8C10.6 5.8 11.4 6.4 12 7.2C12.6 6.4 13.4 5.8 14.6 5.8C16.8 5.8 19 8 22 11.6C19.4 16 16 18.8 12 18.8S4.6 16 2 11.6z',
    ],
    details: ['M2.4 11.6C6 12 9 10.8 12 11.8S18 12 21.6 11.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mouth', 'lips', 'speak', 'talking', 'speech', 'taste', 'tasting', 'kiss', 'red lips',
    'say aloud', 'oral', 'flavor', 'voice input lips', 'chapped lips', 'dry lips', 'lip filler',
    'lip gloss', 'lip liner', 'cold sore', 'smooch', 'mwah', 'pout', 'lip products',
    'lip augmentation', 'where lipstick goes',
  ],
  tr: [
    'ağız', 'dudaklar', 'dudak', 'konuşma ağzı', 'tat alma', 'tatmak', 'öpücük', 'konuş',
    'sesli söyle', 'kırmızı dudak', 'tat', 'ağız sağlığı', 'dudak okuma', 'öpüyorum',
    'lezzet testi', 'dudaklarım çatladı', 'dudağım kurudu', 'dudak uçuğu', 'dudak dolgusu',
    'dudak kalemi', 'dudak parlatıcısı', 'rujun sürüldüğü yer', 'yüzün alt kısmındaki kırmızı',
    'buse', 'muah', 'dudak estetiği', 'botoks salonu', 'dudak ürünleri', 'dolgun dudak',
    'dudak nemlendirici',
  ],
};
