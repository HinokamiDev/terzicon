import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Cream tube', tr: 'Krem tüpü' },
  topic: 'Clothing and care',
  sectors: ['cosmetics', 'health'],
  words: {
    en: ['hand cream', 'ointment', 'toothpaste', 'tube'],
    tr: ['el kremi', 'merhem', 'diş macunu', 'tüp ürün'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4.4, 2],
          [19.6, 2],
          [16.8, 17.4],
          [7.2, 17.4],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    solid: [path(rect(8, 18.6, 8, 3.4), evenRadius(p, 1))],
    details: ['M5.2 5.6H18.8', ...(p.simple ? [] : ['M9.8 10.6H14.2'])],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'squeeze tube', 'sunscreen', 'sun cream', 'face wash', 'cleanser', 'scrub tube', 'gel tube',
    'lotion tube', 'shaving cream', 'foot cream', 'nappy rash cream', 'squeezable packaging',
    'tube of paste', 'bb cream', 'foundation tube', 'medical ointment', 'travel size cream',
    'squeeze it out', 'salve',
  ],
  tr: [
    'tüp', 'tüp krem', 'sıkılan tüp', 'ucu kapaklı tüp', 'sıkmalı ambalaj', 'güneş kremi',
    'güneş koruyucu', 'yüz temizleme jeli', 'peeling tüpü', 'pomat tüpü', 'yara kremi',
    'pişik kremi', 'ayak kremi', 'tıraş kremi', 'macun', 'diş fırçasına sürülen', 'sıkıp sürülen',
    'ezilen tüp', 'cep boy krem', 'fondöten tüpü', 'bb krem', 'losyon tüpü', 'jel tüpü',
    'yapıştırıcı tüpü gibi', 'ağrı kesici merhem', 'dibi düz kapaklı ürün',
  ],
};
