import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Chili', tr: 'Acı biber' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['spicy', 'hot', 'chilli pepper', 'hot sauce'],
    tr: ['acılı', 'baharatlı', 'pul biber', 'acı sos'],
  },
};

export function draw(p) {
  return {
    body: [
      'M9.2 7.6C12 5.4 17 5.6 18.8 9C21.2 15 13.4 22.2 3 21.4C1.8 21.2 1.8 19.8 3 19.6C7.6 18.4 9.2 14.4 8.4 10.6C8.2 9.4 8.4 8.2 9.2 7.6z',
    ],
    lines: [`M14.2 6.4C14.2 4.4 15.8 3.3 ${round(18.6 - capInset(p))} 3.3`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hot pepper', 'chili', 'chilli', 'chili pepper', 'spicy', 'hot', 'red pepper', 'spice level',
    'jalapeno', 'cayenne', 'hot sauce', 'fiery', 'pepper', 'burns my mouth', 'tongue on fire',
    'not too spicy please', 'heat level', 'habanero', 'tabasco', 'extra hot',
    'curved red vegetable', 'mild or hot', 'chili con carne', 'tex mex',
  ],
  tr: [
    'acı biber', 'kırmızı biber', 'acı', 'acılı', 'pul biber', 'sivri biber', 'baharatlı',
    'acı seviyesi', 'acılı olsun', 'acı sos', 'yakıcı', 'süs biberi', 'çok acı', 'acı menü',
    'biber', 'ağzım yandı', 'dilim yanıyor', 'az acılı lütfen', 'acısız olsun', 'isot',
    'arnavut biberi', 'çili', 'cin biberi', 'meksika biberi', 'urfa biberi', 'maraş biberi',
    'kırmızı kıvrık sebze', 'acı sever misin', 'adana acılı', 'acılık derecesi', 'kapya',
  ],
};
