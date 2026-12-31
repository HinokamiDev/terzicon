import { capInset, circle, evenRadius, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Child', tr: 'Çocuk' },
  topic: 'Baby and kids',
  sectors: ['baby', 'travel', 'education'],
  words: { en: ['kid', 'youngster', 'children'], tr: ['ufaklık', 'küçük çocuk', 'çocuk yolcu'] },
};

/** A small person with a balloon. */
export function draw(p) {
  const c = capInset(p);
  return {
    body: [
      circle(7.4, 8.8, 3.9),
      'M17.4 2C20 2 22 4 22 6.6C22 9.2 19.8 11.6 17.4 11.6S12.8 9.2 12.8 6.6C12.8 4 14.8 2 17.4 2z',
    ],
    solid: [path(rect(4.5, 13.9, 5.8, 5), evenRadius(p, 1.2))],
    lines: [
      `M5.5 17V${round(22 - c)}M9.3 17V${round(22 - c)}M5.6 14.8L${round(2 + c)} 18.2M9.2 14.8L14.4 16.8`,
    ],
    fineLines: ['M17.4 11.4C17.4 13.6 15.2 13.6 14.6 17'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'child', 'kid', 'kids', 'children', 'little one', 'young child', 'youngster', 'for kids',
    'child ticket', 'child passenger', 'child fare', 'childrens section', 'kid with a balloon',
    'kids menu', 'grandchild', 'kids party', 'child friendly', 'little person',
    'number of children', 'kids account', 'pediatrician', 'daycare', 'toddler', 'under 12',
    'family with kids',
  ],
  tr: [
    'çocuk', 'çocuklar', 'küçük çocuk', 'ufaklık', 'çocuklar için', 'çocuk bileti', 'çocuk yolcu',
    'çocuk reyonu', 'balonlu çocuk', 'çocuk menüsü', 'çocuk sayısı', 'çocuk indirimi', 'anaokulu',
    'evlat', 'torun', 'çocuklara uygun', 'yetişkin ve çocuk', 'küçük insan', 'bebekten büyük',
    'çocuk sayısı seç', 'çocuk hesabı', 'çocuk doktoru', 'aile üyesi ekle', 'kreş',
    'çocuk yaş grubu', 'bacaksız', 'çocuk güvenliği', 'küçük yaştaki kişi', 'çocuk profili',
    'çocuk yaşı gir',
  ],
};
