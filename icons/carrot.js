import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Carrot', tr: 'Havuç' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['vegetable', 'vegetarian', 'vegan', 'greens'],
    tr: ['sebze', 'vejetaryen', 'sebze meyve'],
  },
  aliases: { sfSymbols: ['carrot'] },
};

export function draw(p) {
  return {
    body: [
      'M7.8 9C10.2 6.4 13.6 6.4 15.6 8.4S17.6 13.8 15 16.2C11.6 19.4 6.4 21.4 3.2 21.9C2.5 22 2 21.5 2.1 20.8C2.6 17.6 4.6 12.4 7.8 9z',
    ],
    details: p.simple ? ['M7 13.4L9.6 16'] : ['M8.4 8.6L11 11.2M5.6 13.4L8 15.8'],
    lines: [
      'M15.4 8.6L20.8 3.2',
      `M15.4 8.6C15 6 15.4 4 16.6 ${round(2 + capInset(p))}`,
      `M15.4 8.6C18 9 20 8.6 ${round(22 - capInset(p))} 7.4`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'i dont eat meat', 'meat free', 'plant based', 'grows underground', 'snowmans nose',
    'good for your eyes', 'farm to table', 'salad', 'healthy greens', 'vegetarian option',
    'crunchy orange thing', 'carrot', 'carrots', 'vegetable', 'veggie', 'root vegetable',
    'orange vegetable', 'rabbit food', 'healthy food', 'produce', 'greengrocer', 'vitamin a',
    'vegetarian', 'fresh veg',
  ],
  tr: [
    'et yemiyorum', 'etsiz menü', 'etsiz yemek', 'bitkisel beslenme', 'yerden çıkan turuncu',
    'kardan adamın burnu', 'gözlere iyi gelen', 'çocuğa sebze yedirmek', 'manavdan taze',
    'pazardan aldım', 'zerzevat', 'salata malzemesi', 'tarladan sofraya', 'yeşillikli', 'havuç',
    'sebze', 'turuncu sebze', 'kök sebze', 'tavşan yemeği', 'a vitamini', 'manav',
    'sağlıklı atıştırmalık', 'sebze reyonu', 'organik sebze', 'yeşil saplı', 'taze sebze',
    'vejetaryen', 'pazar alışverişi', 'havuç suyu',
  ],
};
