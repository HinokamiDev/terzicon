import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Foot size', tr: 'Ayak ölçüsü' },
  topic: 'Clothing and care',
  sectors: ['fashion'],
  words: {
    en: ['shoe size', 'measure foot', 'size guide for shoes'],
    tr: ['ayakkabı numarası', 'numara bul', 'ayağımı ölç', 'kaç numara'],
  },
};

export function draw(p) {
  return {
    body: [
      'M8.2 8C11.4 8 13 10 12.6 12.8C12.3 14.8 11.6 16.2 11.4 18.4C11.2 20.8 10 22 8.2 22S5 20.6 5 18.4C5 15.8 3 14.4 3 11.8C3 9.2 5 8 8.2 8z',
    ],
    solid: [circle(11.2, 4.5, 2.1), circle(7, 4.3, 1.5), circle(3.7, 6.3, 1.25)],
    lines: [
      `M${round(22 - p.weight / 2)} ${round(2 + capInset(p))}V${round(22 - capInset(p))}`,
      (p.simple ? [3, 12, 21] : [3, 7.5, 12, 16.5, 21])
        .map((y, i) => `M${p.simple || i % 2 === 0 ? 16.6 : 18.2} ${y}H21`)
        .join(''),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'foot', 'feet', 'bare foot', 'heel', 'toes', 'ankle', 'foot care', 'foot size', 'kick',
    'podiatry', 'pedicure', 'sole', 'shoes are too tight', 'shoes do not fit', 'what size am i',
    'how long is my foot', 'wide feet', 'eu to us size', 'find my shoe size', 'ruler next to foot',
    'trace your foot', 'brannock', 'kids shoe size', 'foot length',
  ],
  tr: [
    'ayak', 'çıplak ayak', 'ayak tabanı', 'topuk', 'ayak parmakları', 'bilek', 'ayak bakımı',
    'ayak numarası', 'tekme', 'ayağım ağrıyor', 'pedikür', 'yürüme', 'ayak sağlığı', 'ortopedi',
    'ayakkabı dar geldi', 'ayakkabı büyük geldi', 'numaramı bilmiyorum', 'kırk iki numara',
    'ayağım kaç santim', 'ayak uzunluğu', 'tarak genişliği', 'geniş ayak', 'ayağın yanında cetvel',
    'avrupa numarası', 'eu us dönüşümü', 'taban ölçüsü', 'çocuğun ayak ölçüsü',
    'ayakkabı ölçü tablosu', 'ayağının izini kağıda çiz', 'tabanlık',
  ],
};
