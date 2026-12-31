export const about = {
  name: { en: 'Bell pepper', tr: 'Dolmalık biber' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['capsicum', 'sweet pepper', 'green pepper', 'paprika'],
    tr: ['kapya biber', 'dolma biber', 'tatlı biber', 'yeşil biber'],
  },
};

/** Square shoulders and three lobes; an apple is round, a pumpkin is wide. */
export function draw() {
  return {
    body: [
      'M12 7.4C10.8 6.6 9.6 6.2 8 6.2C4.6 6.2 2.8 8.4 3 11.6C3.2 14 4.6 15.6 5 17.8C5.4 20.4 6.6 22 8.4 22C9.6 22 10 20.9 10.6 20.9C11.2 20.9 11.2 22 12 22C12.8 22 12.8 20.9 13.4 20.9C14 20.9 14.4 22 15.6 22C17.4 22 18.6 20.4 19 17.8C19.4 15.6 20.8 14 21 11.6C21.2 8.4 19.4 6.2 16 6.2C14.4 6.2 13.2 6.6 12 7.4z',
    ],
    details: ['M11.6 8C9.6 9.8 8.8 13 9.6 16.2M12.4 8C14.4 9.8 15.2 13 14.4 16.2'],
    solid: [
      'M10.8 7.2C10.8 5 11 4.2 12.4 2.4C12.8 1.9 13.6 1.8 14.1 2.2L15.2 3C15.8 3.4 15.8 4.1 15.4 4.7C14.4 5.9 14 6.4 14 7.6C13 8.4 11.6 8.2 10.8 7.2z',
    ],
  };
}
export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bell peppers', 'red pepper', 'yellow pepper', 'orange pepper', 'stuffed pepper',
    'roasted peppers', 'pepper not spicy', 'sliced pepper', 'pizza topping', 'salad vegetable',
    'stir fry vegetable', 'greengrocer', 'produce aisle', 'fresh vegetables',
    'vegetable with lobes', 'hollow vegetable', 'vegetarian option', 'stuffed vegetable',
    'red yellow green vegetable', 'mild pepper not hot', 'chunky pepper', 'pizza topping vegetable',
    'roasted red pepper', 'stem on top vegetable', 'vegetable shaped like bell', 'fajita vegetable',
    'stuffed peppers',
  ],
  tr: [
    'dolmalık', 'biber dolması', 'kırmızı biber', 'sarı biber', 'közlenmiş biber', 'biber salçası',
    'california biberi', 'acı olmayan biber', 'renkli biber', 'menemenlik biber', 'köz biber',
    'sebze reyonu', 'taze sebze', 'manav', 'pazar alışverişi', 'içi boş sebze', 'zeytinyağlı dolma',
    'etli dolma', 'içi doldurulan sebze', 'zeytinyağlı dolma malzemesi', 'kırmızı yeşil sarı sebze',
    'tombul biber', 'sapı üstünde yeşil sebze', 'menemene doğranan', 'salataya doğranan biber',
    'pizza üstündeki biber', 'manavdaki renkli biber', 'kaliforniya biberi', 'çan biçimli sebze',
  ],
};
