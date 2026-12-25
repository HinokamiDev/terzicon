import { circle } from '#draw';

export const about = {
  name: { en: 'Pizza', tr: 'Pizza' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['pizza slice', 'fast food'], tr: ['pizza dilimi', 'hazır yemek'] },
};

export function draw(p) {
  return {
    body: [
      'M2.4 7.6C1.9 6.8 2.2 5.8 3 5.3C8.4 1.9 15.6 1.9 21 5.3C21.8 5.8 22.1 6.8 21.6 7.6L13 21.2C12.5 22 11.5 22 11 21.2z',
    ],
    details: ['M4.2 9.6C9 6.8 15 6.8 19.8 9.6'],
    dots: p.simple
      ? [circle(12, 13.4, 1.7)]
      : [circle(10, 12.2, 1.35), circle(14.2, 12.8, 1.35), circle(12, 17, 1.2)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'craving pizza', 'what to order tonight', 'cheesy dough triangle', 'food with toppings',
    'thin crust', 'margherita', 'large pizza', 'pizza place', 'movie night food',
    'deliver to my door hot', 'pizza deal', 'pizza party', 'pizza slice', 'slice of pizza',
    'pepperoni pizza', 'cheese pizza', 'pizzeria', 'order pizza', 'takeaway', 'italian food',
    'junk food', 'pie slice', 'i am hungry',
  ],
  tr: [
    'canım pizza çekti', 'akşama ne söylesek', 'evde yemek yok', 'üçgen kesilmiş yemek',
    'üstü peynirli hamur', 'yuvarlak hamur işi', 'karışık pizza', 'ince hamur', 'büyük boy',
    'eve sipariş yemek', 'arkadaşlarla maç yemeği', 'kampanyalı menü', 'sıcak teslim', 'margarita',
    'pizza', 'pizza dilimi', 'dilim pizza', 'peynirli pizza', 'sucuklu pizza', 'pizzacı',
    'pizza sipariş et', 'fast food', 'acıktım', 'yemek söyle', 'üçgen dilim', 'italyan yemeği',
    'pide benzeri', 'ayaküstü yemek', 'restoran menüsü',
  ],
};
