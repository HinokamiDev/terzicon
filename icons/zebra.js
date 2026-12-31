import { circle } from '#draw';

export const about = {
  name: { en: 'Zebra', tr: 'Zebra' },
  topic: 'Weather and nature',
  sectors: ['travel', 'baby', 'books'],
  words: { en: ['striped horse', 'savanna'], tr: ['çizgili at', 'savana'] },
};

/** Head of a horse; neck and upright mane are nothing but stripes. */
export function draw() {
  return {
    body: [
      'M9.4 4.2L10.2 1.8L12.6 4.2C14.4 6.4 14.6 9.4 12.6 11.6C11.6 12.8 10.4 13.8 9 15.2L6.8 17.4C5.6 18.6 4 18.4 3 17.2C1.9 15.9 1.9 14.6 2.7 13.2L6 7C6.8 5.6 7.9 4.8 9.4 4.2z',
    ],
    solid: [
      'M3 12.6L9 15.2L6.8 17.4C5.6 18.6 4 18.4 3 17.2C1.9 15.9 1.9 14.6 3 12.6z',
      'M13.6 2.4C15.4 2.7 17 3.6 18.2 5C17.8 7.2 17 8.8 15.4 10.2C16 7.4 15.4 4.6 13.6 2.4z',
      'M19.4 6.4C20.7 8 21.5 9.8 21.9 11.8C19.6 13.8 16.6 14.4 13.2 13.4C16.2 12.2 18.4 10 19.4 6.4z',
      'M22.2 13.6C22.3 14.8 22.3 16 22.3 17.2C19.4 18.8 15.8 18.8 11.8 17C12.1 16.3 12.2 15.6 12.2 14.9C15.8 16.2 19.4 15.8 22.2 13.6z',
      'M22.3 19V22H10.2C10.4 20.8 10.8 19.7 11.3 18.6C15 20.4 19 20.4 22.3 19z',
    ],
    dots: [circle(8.9, 8.8, 1.2)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'stripes', 'striped animal', 'black and white', 'africa', 'zoo', 'wildlife', 'savanna',
    'wild horse', 'zebra print', 'safari animal', 'zebra stripes', 'zebra head', 'striped horse',
    'zebra pattern', 'not a horse with stripes', 'horse in pajamas', 'madagascar marty',
    'crosswalk animal', 'barcode animal', 'black white stripes', 'juventus', 'lion prey',
    'serengeti', 'letter z animal', 'upright mane',
  ],
  tr: [
    'zebra', 'çizgili at', 'siyah beyaz çizgili', 'çizgili hayvan', 'afrika hayvanı',
    'hayvanat bahçesi', 'yaban atı', 'şeritli', 'savana', 'yaban hayatı', 'zebra deseni',
    'vahşi doğa', 'zebra kafası', 'zebra çizgileri', 'siyah mı beyaz mı', 'afrika atı',
    'pijamalı at', 'çizgili pijama giymiş', 'siyah beyaz at', 'yaya geçidi hayvanı',
    'afrikada ata benzeyen', 'çizgileri olan', 'safarideki çizgili', 'dik yeleli', 'zebralar',
    'barkod gibi hayvan', 'aslanların avladığı', 'juventus', 'çizgili otçul',
  ],
};
