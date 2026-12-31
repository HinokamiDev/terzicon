import { circle } from '#draw';

export const about = {
  name: { en: 'Eagle', tr: 'Kartal' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books'],
  words: {
    en: ['bald eagle', 'raptor', 'hawk', 'falcon', 'bird of prey'],
    tr: ['yırtıcı kuş', 'şahin', 'doğan', 'atmaca'],
  },
};

/** Hooked beak under a stern brow, ragged neck feathers. */
export function draw() {
  return {
    body: [
      'M8 7.4C9 4.2 11.8 2.2 15 2.2C17.4 2.2 19 3 20.2 4.4L19 5C20.8 7 21.8 9.4 22 12.2L20.6 11.4C21.4 14.6 21.4 17.6 20.6 20.8L17.8 18.4L15.6 22L13 18.6L9.8 21C10.4 18 10.2 15.8 9 14C8.4 13 8 12.4 8 11.4z',
    ],
    solid: [
      'M9 6.8C5 6.4 2 8.4 2 12.2C2 13.8 2.4 15.2 3.2 16.4C3.8 14 5.6 13 9 13.4z',
      'M9 6.4L15.4 8.8L15 10.4C12.8 10.4 10.6 9.8 8.6 8.6z',
    ],
    dots: [circle(12, 11, 1.1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'eagle', 'bald eagle', 'bird of prey', 'raptor', 'soaring', 'sharp eye', 'hawk', 'falcon',
    'golden eagle', 'eagle eye', 'hooked beak', 'national bird', 'hunts from the sky',
    'sees from far away', 'mountain bird', 'falconry', 'predator bird', 'osprey', 'eagles nest',
    'usa symbol bird', 'white head brown body', 'big talons', 'freedom bird', 'king of birds',
    'strong wings', 'germany emblem', 'swoops down', 'patriotic', 'predatory bird face',
  ],
  tr: [
    'kartal', 'beyaz başlı kartal', 'yırtıcı kuş', 'kara kartal', 'şahin gibi kuş', 'güç sembolü',
    'keskin göz', 'dağ kuşu', 'avcı kuş', 'şahin', 'doğan', 'atmaca', 'kartal bakışı',
    'kartal yuvası', 'kıvrık gagalı avcı', 'yükseklerde uçan', 'gökten avlanan',
    'çift başlı kartal', 'amerikan arması kuşu', 'pençesiyle avlayan', 'keskin gözlü kuş',
    'gökyüzünün kralı', 'geniş kanatlı avcı', 'yırtıcı gagalı', 'kartallar', 'sarp kayalarda yuva',
    'selçuklu arması', 'almanya arması', 'dağların üstünde süzülen', 'kel başlı kuş',
    'özgürlük kuşu',
  ],
};
