import { circle } from '#draw';

export const about = {
  name: { en: 'Squirrel', tr: 'Sincap' },
  topic: 'Weather and nature',
  sectors: ['baby', 'books', 'home'],
  words: {
    en: ['chipmunk', 'red squirrel', 'bushy tail'],
    tr: ['fındık seven', 'kabarık kuyruk', 'park hayvanı'],
  },
};

/** The tail is as big as the animal and rolls over at the top. */
export function draw(p) {
  return {
    body: [
      'M13 21.8C15.4 19 15 16.4 13.6 13.6C11.6 9.8 12 5.6 14.6 3.4C17.4 1 21.6 2.2 22.4 5.6C22.8 7.8 21.4 9.6 19.4 9.2C21.6 11.4 22.4 14 21.6 16.8C20.6 20 17.8 21.8 14.6 21.8z',
    ],
    solid: [
      'M6.8 5.6L7.4 2.6C9.2 3.4 10 4.8 9.8 6.6C10.8 7.8 11 9.2 10.4 10.6C12.4 12.8 13.4 15.6 12.8 18.4C12.6 20 12.4 21 11.8 21.8H4.6C4.6 20.4 5.4 19.6 6.8 19.4C5.6 18.2 5.4 16.8 6 15.2L3.6 15C3.2 14 3.6 13.2 4.6 13L6.4 12.4C6.6 12 6.6 11.6 6.4 11.2C4.8 11.4 3.2 11 2.4 10C1.8 9 2.4 8.2 3.4 7.6C4.4 6.4 5.4 5.6 6.8 5.6z' +
        (p.simple ? '' : circle(6.2, 7.6, 0.8)),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'squirrel', 'chipmunk', 'bushy tail', 'eats nuts', 'acorn lover', 'park animal', 'climbs trees',
    'red squirrel', 'hides nuts for winter', 'saving for later', 'forest animal',
    'squirrel away money', 'nut collector', 'small and quick', 'big fluffy tail',
    'lives in a tree hole', 'flying squirrel', 'storing food', 'autumn animal', 'ice age', 'acorn',
    'buries nuts', 'savings account', 'alvin', 'question mark tail', 'runs up trees',
    'city park animal', 'saves up', 'nibbling animal',
  ],
  tr: [
    'sincap', 'fındık yiyen', 'kabarık kuyruklu', 'ağaca tırmanan hayvan', 'parktaki sincap',
    'palamut toplayan', 'kışa hazırlık yapan', 'fındık saklayan', 'orman hayvanı', 'kızıl sincap',
    'uçan sincap', 'ceviz seven', 'küçük ve hızlı', 'ağaç kovuğunda yaşayan', 'sincap yuvası',
    'daldan dala atlayan', 'kış için biriktiren', 'kocaman kuyruklu', 'sincap beslemek',
    'fındık kemiren', 'kuyruğu kendinden büyük', 'buz devri', 'para biriktirmek', 'palamut',
    'parkta ağaca kaçan', 'sincaplar', 'alvin', 'birikim hesabı', 'kenara para koymak',
    'kızıl tüylü küçük', 'yemişini gömen', 'kuyruğu soru işareti gibi', 'hareketli küçük hayvan',
  ],
};
