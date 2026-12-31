import { circle, movePath } from '#draw';

export const about = {
  name: { en: 'Lion', tr: 'Aslan' },
  topic: 'Weather and nature',
  sectors: ['travel', 'books', 'baby'],
  words: {
    en: ['big cat', 'king of the jungle', 'leo'],
    tr: ['ormanlar kralı', 'yeleli kedi', 'aslan burcu'],
  },
};

/** The mane is one dark mass; the head with its round ears stays open in it. */
export function draw() {
  const mane =
    'M12 1.6C15 1.4 18.2 2.6 20.4 5.5C20 5.5 19.8 5.6 19.6 5.7C21.2 7.4 22.2 9.4 22.4 12C21.9 11.7 21.4 11.6 20.9 11.7C21.6 13.6 21.4 16 20.2 18C20 17.6 19.6 17.3 19.2 17.2C18.8 19 17.4 20.6 15.4 21.6C15.4 21.1 15.2 20.7 14.9 20.4C14.2 21.4 13.2 22.2 12 22.6C10.8 22.2 9.8 21.4 9.1 20.4C8.8 20.7 8.6 21.1 8.6 21.6C6.6 20.6 5.2 19 4.8 17.2C4.4 17.3 4 17.6 3.8 18C2.6 16 2.4 13.6 3.1 11.7C2.6 11.6 2.1 11.7 1.6 12C1.8 9.4 2.8 7.4 4.4 5.7C4.2 5.6 4 5.5 3.6 5.5C5.8 2.6 9 1.4 12 1.6z';
  // Runs the other way round, which cuts it out of the mane.
  const head =
    'M12 6C10.9 6 9.9 6.2 9 6.5C8.7 5.4 7.7 4.8 6.6 5C5.3 5.3 4.8 6.7 5.4 7.8C5.6 8.4 6 8.7 6.4 8.9C5.9 10.2 5.9 11.6 6.3 12.9C6.8 14.5 7.6 15.4 8 16.5C8.7 18.4 10 19.4 12 19.4C14 19.4 15.3 18.4 16 16.5C16.4 15.4 17.2 14.5 17.7 12.9C18.1 11.6 18.1 10.2 17.6 8.9C18 8.7 18.4 8.4 18.6 7.8C19.2 6.7 18.7 5.3 17.4 5C16.3 4.8 15.3 5.4 15 6.5C14.1 6.2 13.1 6 12 6z';
  const eyes = [circle(9.2, 11, 1.25), circle(14.8, 11, 1.25)];
  const nose =
    'M10.4 13.4H13.6C14.1 13.4 14.3 13.9 14 14.3L12.75 15.8V17.2H11.25V15.8L10 14.3C9.7 13.9 9.9 13.4 10.4 13.4z';
  return {
    solid: [mane + head, ...eyes, nose],
    selected: {
      solid: null,
      body: [mane],
      details: [movePath(head, 1.08, 1.12, 0.91)],
      dots: [...eyes, nose],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lion', 'leo', 'king of the jungle', 'mane', 'big cat', 'roar', 'wild animal', 'courage', 'zoo',
    'zodiac', 'predator', 'lion face', 'lion head', 'leo zodiac sign', 'brave', 'safari animal',
    'strength', 'king of beasts', 'lion cub', 'pride', 'fluffy hair around face', 'roaring',
    'narnia', 'july august birthday', 'jungle king', 'mgm logo', 'singapore symbol',
    'england football badge', 'golden mane',
  ],
  tr: [
    'aslan', 'aslan yüzü', 'yeleli', 'ormanlar kralı', 'aslan burcu', 'vahşi kedi', 'yırtıcı',
    'kükreme', 'güç', 'cesaret', 'liderlik', 'hayvanat bahçesi', 'burçlar', 'büyük kedi',
    'aslan kafası', 'aslan gibi güçlü', 'aslan parçası', 'yavru aslan', 'yeleli hayvan',
    'orman kralı', 'başı tüylerle çevrili', 'kükreyen', 'safari hayvanı', 'cimbom',
    'ağustos doğumlular', 'sarı yeleli', 'aslanlar', 'arması hayvanlı', 'narnia',
    'anadolu aslanı heykeli', 'güneş gibi yeleli yüz',
  ],
};
