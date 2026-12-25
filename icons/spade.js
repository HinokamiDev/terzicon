export const about = {
  name: { en: 'Spade', tr: 'Maça' },
  topic: 'Games and culture',
  sectors: ['books'],
  words: {
    en: ['spades', 'card suit', 'ace of spades'],
    tr: ['maça simgesi', 'iskambil maçası', 'maça ası'],
  },
};

export function draw() {
  return {
    body: [
      'M12 2C14.4 5.6 21.4 8.8 21.4 13.8A4.7 4.7 0 0 1 13.4 17H10.6A4.7 4.7 0 0 1 2.6 13.8C2.6 8.8 9.6 5.6 12 2z',
    ],
    // The stem flares like the one on the playing card.
    solid: ['M10.8 16H13.2C13.3 18.8 14.2 20.6 16.2 22H7.8C9.8 20.6 10.7 18.8 10.8 16z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spade', 'spades', 'spade suit', 'card suit', 'black suit', 'playing cards', 'ace of spades',
    'card game', 'suit symbol', 'queen of spades', 'king of spades', 'poker suit', 'deck of cards',
    'upside down heart', 'black leaf shape', 'bridge game', 'solitaire', 'spades game',
    'black heart with a stem', 'pointy black leaf on cards', 'trump suit', 'jack of spades',
    'ace card', 'blackjack', 'casino', 'bluffing', 'card night', 'pip on a card', 'pique',
    'four suits',
  ],
  tr: [
    'maça', 'maça ası', 'maça kızı', 'maça papazı', 'maça kâğıdı', 'iskambil maçası', 'kart oyunu',
    'oyun kâğıdı', 'siyah kart', 'kart simgesi', 'iskambil işareti', 'poker', 'briç', 'batak',
    'koz maça', 'ters kalp', 'saplı siyah yaprak', 'king oyunu', 'kâğıt destesi',
    'kağıtlardaki siyah yaprak', 'ucu sivri siyah kalp', 'sapı olan ters yürek', 'pik', 'pika',
    'kozum maça', 'maça beyi', 'vale maça', 'ihaleli batak', 'blöf yapmak', '52lik deste',
    'kağıt oynayalım', 'kahvede kağıt', 'yirmi bir',
  ],
};
