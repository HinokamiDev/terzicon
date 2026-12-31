import { circle, round } from '#draw';

export const about = {
  name: { en: 'Rat', tr: 'Sıçan' },
  topic: 'Weather and nature',
  sectors: ['home', 'health'],
  words: { en: ['mouse', 'rodent', 'pest control'], tr: ['fare', 'sıçan', 'kemirgen', 'haşere'] },
};

/** Pointed nose, round ear and a long bare tail. */
export function draw(p) {
  const tail = round(19.4 - (p.weight * (p.contrast || 1)) / 2);
  return {
    body: [
      'M1.8 16.4C3.6 11.4 7.6 7.4 12 7.4C15.8 7.4 18 10.8 18 14.8C18 17.8 16.4 19.4 14 19.4H4.2C2.4 19.4 1.4 17.8 1.8 16.4z',
    ],
    gap: [circle(9.9, 7.9, 3.4)],
    lines: [
      circle(9.9, 7.9, round(3.8 - p.weight / 2)),
      `M13.8 ${tail}H18C21 ${tail} 22 16 20.8 13.6C19.4 11 18.8 8.4 20.8 5.4`,
    ],
    dots: [circle(6.8, 14.4, 1.15)],
    solid: [
      circle(2.8, 16.2, 1.4),
      'M5.2 18.4H9.4V19A2 2 0 0 1 7.4 21H5.2z',
      'M12 18.4H16.2V19A2 2 0 0 1 14.2 21H12z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rat', 'rodent', 'sewer rat', 'pest', 'pest control', 'vermin', 'long tail', 'infestation',
    'lab rat', 'plague', 'large mouse', 'exterminator', 'mouse animal', 'mouse in my kitchen',
    'eats cheese', 'mousetrap', 'field mouse', 'mice', 'little mouse', 'afraid of mice',
    'animal testing', 'ratatouille', 'lives in the sewer', 'chews cables', 'cat chases it',
    'unwanted house guest', 'rat poison', 'gnawing animal', 'jerry', 'subway animal', 'bald tail',
  ],
  tr: [
    'sıçan', 'lağım faresi', 'büyük fare', 'kemirgen', 'uzun kuyruk', 'haşere', 'fare ilacı',
    'zararlı hayvan', 'ilaçlama', 'haşere kontrolü', 'kanalizasyon faresi', 'deney faresi',
    'fare istilası', 'kemirici', 'uzun kuyruklu', 'evde fare var', 'mutfakta fare gördüm',
    'fare kapanı', 'peynir seven hayvan', 'minik fare', 'tarla faresi', 'kediden kaçan',
    'fareden korkuyorum', 'ratatuy', 'lağımda yaşayan', 'mutfaktaki istenmeyen misafir',
    'peynire gelen', 'kapana yakalanan', 'kemiren hayvan', 'evi kemirgen bastı', 'veba',
    'belediye fare şikayeti', 'kediyle düşman', 'farelere karşı ilaç', 'ince uzun kuyruklu',
    'jerry', 'kabloları kemiren',
  ],
};
