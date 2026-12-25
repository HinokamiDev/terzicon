import { round } from '#draw';

export const about = {
  name: { en: 'Quote', tr: 'Alıntı' },
  topic: 'Contact',
  sectors: ['core'],
  words: { en: ['quotation', 'testimonial'], tr: ['tırnak', 'söz', 'görüş'] },
  aliases: { sfSymbols: ['quote.opening'] },
};

export function draw() {
  return {
    solid: [0, 11].map(
      (x) =>
        `M${round(2.4 + x)} 18V11.6C${round(2.4 + x)} 7.8 ${round(4.8 + x)} 5.4 ${round(9.4 + x)} 5V8.2C${round(7.4 + x)} 8.6 ${round(6.5 + x)} 9.6 ${round(6.4 + x)} 11.2H${round(10.6 + x)}V18z`,
    ),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'quote', 'quotation', 'quotation marks', 'testimonial', 'blockquote', 'citation', 'cite',
    'quote mark', 'saying', 'customer words', 'inverted commas', 'pull quote', 'what customers say',
    'in their own words', 'famous words', 'he said she said', 'excerpt', 'speech marks',
    'happy clients', 'proverb', 'said by someone', 'two floating commas', 'from the book',
    'press mentions',
  ],
  tr: [
    'alıntı', 'tırnak', 'tırnak işareti', 'söz', 'görüş', 'müşteri yorumu sözü', 'referans yazısı',
    'ne dediler', 'özlü söz', 'çift tırnak', 'alıntı yap', 'birinin sözü', 'tavsiye yazısı',
    'demiş ki', 'müşterilerimiz ne diyor', 'bizi anlatanlar', 'böyle söyledi', 'ünlü sözü',
    'vecize', 'iktibas', 'kitaptan bir cümle', 'aynen aktar', 'bizden memnun kalanlar',
    'başkasının cümlesi', 'uçan virgüller', 'iki virgül yan yana', 'mutlu müşteriler',
    'basında biz', 'çarpıcı cümle', 'özdeyiş',
  ],
};
