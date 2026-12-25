import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Cupcake', tr: 'Kap kek' },
  topic: 'Food and drink',
  sectors: ['food', 'baby'],
  words: { en: ['muffin', 'fairy cake', 'frosted cake'], tr: ['kapkek', 'muffin', 'kremalı kek'] },
};

export function draw(p) {
  return {
    // The top comes last, so that its lower edge covers the edge below it.
    body: [
      path(
        [
          [4.6, 12.4, 0],
          [19.4, 12.4, 0],
          [17.4, 22],
          [6.6, 22],
        ],
        evenRadius(p, 1.6),
      ),
      'M5 14.4A3 3 0 0 1 5.2 8.6A3 3 0 0 1 8.2 4.6H15.8A3 3 0 0 1 18.8 8.6A3 3 0 0 1 19 14.4z',
    ],
    details: p.simple
      ? ['M12 15V21']
      : ['M5.4 8.8C9 10.4 14.6 10.2 18.6 8.8', 'M9.4 14.4L10 21M14.6 14.4L14 21'],
    solid: [circle(12, 3.2, 1.8)],
    selected: p.simple ? { details: ['M3 14H21', 'M12 15V23'] } : {},
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fairy cake', 'frosting', 'dessert', 'sweet treat', 'bakery', 'baking', 'birthday treat',
    'pastry shop', 'icing', 'small cake', 'cupcake', 'muffin', 'buttercream', 'cake in a paper cup',
    'bake sale', 'cherry on top', 'sweet tooth', 'party food', 'single serving cake',
    'tiny cake for one', 'peel the paper', 'swirl on top', 'treats for the class',
    'baby shower sweets', 'custom orders', 'cake decorating class', 'one candle small cake',
    'piped frosting', 'red velvet', 'bridal shower dessert', 'order a dozen for party',
  ],
  tr: [
    'kapkek', 'cupcake', 'muffin', 'küçük kek', 'kremalı kek', 'tatlı', 'pastane', 'butik pasta',
    'doğum günü keki', 'kek siparişi', 'fırından tatlı', 'üstü kremalı', 'kağıt kalıpta kek',
    'tatlı krizi', 'tek kişilik pasta', 'kirazlı kek', 'çocuk partisi', 'krem şantili',
    'fırında kek yapmak', 'ikramlık', 'muffine benzeyen süslü', 'bardakta gibi pasta',
    'el kadar pasta', 'tepesi krema dolu', 'kağıdını soyup yediğin', 'mafin', 'kapkeyk', 'top kek',
    'okula götürülecek ikram', 'kına gecesi ikramı', 'bebek mevlidi ikramı', 'baby shower ikramı',
    'kişiye özel kek', 'butik pastacı', 'mum dikilen küçük kek', 'pasta kursu',
  ],
};
