import { circle } from '#draw';

export const about = {
  name: { en: 'Dinosaur', tr: 'Dinozor' },
  topic: 'Weather and nature',
  sectors: ['baby', 'books'],
  words: {
    en: ['dino', 'brontosaurus', 'prehistoric', 'fossil'],
    tr: ['dino', 'tarih öncesi', 'fosil', 'uzun boyunlu dinozor'],
  },
};

/** Long neck, round back, tail to the ground. */
export function draw(p) {
  return {
    body: [
      'M6.6 2C9.8 2 11.8 4.2 11.8 7.4C11.8 9.4 12.4 10.4 13.8 10.4C17.2 10.4 18.8 12.6 19.4 15C19.8 16.6 20.6 17.6 22.4 17.8C22 19.4 20.4 20 18.8 19.8V22H15V19.2H11.2V22H7.4V18.4C5.8 16.6 5.4 14.4 5.4 12V9.6H4.4C2.8 9.6 1.8 8.2 1.8 6.4C1.8 3.8 3.8 2 6.6 2z',
    ],
    solid:
      p.weight < 1.4
        ? null
        : [
            'M7.4 19.2H11.2V22H7.4z',
            'M15 19.2H18.8V22H15z',
            'M19.4 15C19.8 16.6 20.6 17.6 22.4 17.8C22 19.4 20.4 20 18.8 19.8z',
          ],
    dots: p.simple
      ? [circle(6.6, 6.2, 1.15)]
      : [circle(6.6, 6.2, 1.15), circle(14.4, 14, 1), circle(10.4, 13.4, 1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dinosaur', 'dino', 'tyrannosaurus', 't rex', 'prehistoric', 'jurassic', 'fossil', 'extinct',
    'giant reptile', 'paleontology', 'natural history museum', 'sauropod', 'long neck',
    'brontosaurus', 'diplodocus', 'dinosaur toys', 'old fashioned', 'stone age',
    'kid loves dinosaurs', 'died from a meteor', 'millions of years ago', 'huge lizard',
    'very long neck animal', 'triceratops', 'velociraptor', 'dig up bones', 'dinosaur park',
    'mesozoic', 'dino egg', 'outdated',
  ],
  tr: [
    'dinozor', 'dino', 't rex', 'tiranozor', 'tarih öncesi', 'fosil', 'jura dönemi', 'dev yaratık',
    'nesli tükenmiş', 'paleontoloji', 'uzun boyunlu dinozor', 'otçul dinozor', 'dev sürüngen',
    'brontozor', 'doğa tarihi müzesi', 'eski çağ', 'çocuk dinozorları', 'dinozor oyuncağı',
    'modası geçmiş', 'dinozordan kalma', 'çocuğum dinozor delisi', 'milyonlarca yıl önce yaşayan',
    'göktaşıyla yok olan hayvan', 'upuzun boynu olan hayvan', 'kocaman kertenkele', 'dayno',
    'dinazor', 'jurassic park', 'kazıda çıkan kemik', 'dinozor parkı', 'çok eski kafalı',
    'mezozoik', 'dinozor yumurtası', 'devrini kapatmış',
  ],
};
