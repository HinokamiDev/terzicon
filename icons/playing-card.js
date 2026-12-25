import { path, rect } from '#draw';

export const about = {
  name: { en: 'Playing card', tr: 'İskambil' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['card game', 'ace of spades', 'deck'],
    tr: ['oyun kâğıdı', 'maça ası', 'kart oyunu', 'deste'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4, 2, 16, 20), p)],
    dots: [
      'M12 6.6C12 6.6 16.6 10.4 16.6 13A2.4 2.4 0 0 1 12.9 15L13.6 17.4H10.4L11.1 15A2.4 2.4 0 0 1 7.4 13C7.4 10.4 12 6.6 12 6.6z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cards', 'playing cards', 'ace', 'spade', 'spades', 'deck of cards', 'pack of cards', 'bridge',
    'solitaire', 'blackjack', 'casino', 'deal the cards', 'draw a card', 'magic trick', 'bluff',
    'hand of cards', 'card with a letter', 'game night', 'suit', 'gambling',
  ],
  tr: [
    'iskambil kâğıdı', 'kâğıt oyunu', 'kart destesi', 'oyun kartı', 'oyun kartları', 'maça', 'kupa',
    'karo', 'sinek', 'as', 'kâğıt oynamak', 'kahvede oynanan', 'pişti', 'batak', 'okey değil kâğıt',
    'briç', 'poker', 'sihirbaz kartı', 'kart numarası', 'blöf', 'elim güçlü', 'kartları dağıt',
    'desteden kart çek', 'masa oyunları', 'köşesinde harf olan kart', 'ters yaprak desenli kart',
    'akşam oyun oynayalım', 'şans oyunu',
  ],
};
