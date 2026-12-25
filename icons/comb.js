import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Comb', tr: 'Tarak' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['hair comb', 'hairdresser', 'hair care', 'barber'],
    tr: ['saç tarama', 'kuaför', 'saç bakımı', 'berber'],
  },
  aliases: { sfSymbols: ['comb'] },
};

export function draw(p) {
  return {
    solid: [
      path(
        [
          [2, 4],
          [22, 4],
          [22, 8.6, 0.3],
          [2, 8.6, 0.3],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    lines: (p.simple ? [3.2, 7.6, 12, 16.4, 20.8] : [3, 6.6, 10.2, 13.8, 17.4, 21]).map(
      (x) => `M${x} 8V${round(20 - capInset(p))}`,
    ),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'comb hair', 'brush hair', 'teeth in a row', 'fine tooth comb', 'beard comb', 'hairbrush',
    'haircut', 'hair salon', 'barbershop', 'book a haircut', 'detangle', 'hair styling', 'grooming',
    'stylist', 'pocket comb', 'lice comb', 'pet grooming', 'messy hair', 'tidy up hair',
  ],
  tr: [
    'saç tarağı', 'taranmak', 'saçımı taramak', 'dişli alet', 'ince dişli tarak', 'sık dişli',
    'bit tarağı', 'sakal tarağı', 'saç fırçası', 'saç kesimi', 'saç şekillendirme',
    'kuaför randevusu', 'saç salonu', 'berber dükkânı', 'saçım karıştı', 'saç açıcı',
    'erkek bakımı', 'sakal düzeltme', 'saç stilisti', 'kuaförlük hizmetleri', 'saçını düzelt',
    'evcil hayvan tarama', 'tüy tarama', 'cep tarağı', 'kemik tarak', 'saç toplama öncesi',
  ],
};
