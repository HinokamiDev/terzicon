import { circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Handbag', tr: 'El çantası' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['purse', 'shoulder bag', 'ladies bag'],
    tr: ['kadın çantası', 'omuz çantası', 'kol çantası'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [4.4, 9],
          [19.6, 9],
          [22, 21.4],
          [2, 21.4],
        ],
        evenRadius(p, 2.6),
      ),
    ],
    lines: [`M7.4 9.4V6.8A4.6 ${round(4.8 - half)} 0 0 1 16.6 6.8V9.4`],
    details: ['M3.4 14.2H10M14 14.2H20.6'],
    dots: [circle(12, 14.2, 1.7)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bag for a wedding', 'evening bag', 'carried on the arm', 'crossbody bag', 'everyday bag',
    'gift bag for mom', 'holds phone and lipstick', 'bags', 'satchel for women',
    'bag with handle straps', 'hobo bag', 'bag collection', 'handbag', 'purse', 'bag', 'tote',
    'shoulder bag', 'fashion accessory', 'womens bag', 'leather bag', 'pocketbook', 'carry bag',
    'designer bag',
  ],
  tr: [
    'düğüne takacak çanta', 'koluma takacağım', 'hediyelik çanta', 'cüzdan telefon koymalık',
    'anneme çanta', 'günlük çanta', 'abiye çanta', 'çapraz askılı çanta', 'tek kulplu kadın eşyası',
    'içine ruj konan', 'çantalar', 'çanta reyonu', 'kadın aksesuar', 'gece çantası', 'bez çanta',
    'el çantası', 'çanta', 'kadın çantası', 'kol çantası', 'omuz çantası', 'deri çanta', 'aksesuar',
    'moda', 'portföy çanta', 'çanta modelleri', 'şık çanta', 'saplı çanta', 'bayan çanta',
    'çanta al', 'clutch',
  ],
};
