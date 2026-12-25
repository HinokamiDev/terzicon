import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Takeout', tr: 'Paket servis' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['takeaway', 'take out', 'to go', 'food bag', 'order in'],
    tr: ['gel al', 'eve sipariş', 'yemek paketi', 'kese kâğıdı', 'al götür'],
  },
  aliases: { sfSymbols: ['takeoutbag.and.cup.and.straw'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2.6],
          [6.7, 4.4],
          [9.3, 2.6],
          [12, 4.4],
          [14.7, 2.6],
          [17.3, 4.4],
          [20, 2.6],
          [20, 22],
          [4, 22],
        ],
        evenRadius(p, 1),
      ),
    ],
    details: ['M7.8 9.6V11.4A2 2 0 0 0 11.8 11.4V9.6M9.8 13.4V18.2', 'M15.6 9.6V18.2'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'paper bag', 'brown bag', 'grocery bag', 'lunch bag', 'takeaway', 'takeout', 'eco bag',
    'shopping bag', 'to go', 'recyclable bag', 'paper sack', 'pickup order', 'takeout box',
    'food delivery', 'chinese takeout', 'order food', 'carry out', 'noodle box', 'food container',
    'doggy bag', 'oyster pail', 'chopsticks box',
  ],
  tr: [
    'kese kağıdı', 'kağıt torba', 'kağıt poşet', 'alışveriş torbası', 'paket servis', 'gel al',
    'öğle yemeği paketi', 'manav torbası', 'çevreci poşet', 'geri dönüşümlü torba',
    'market torbası', 'kahverengi torba', 'yemeğimi paketle', 'sipariş torbası', 'paket yemek',
    'yemek kutusu', 'eve servis', 'çin yemeği kutusu', 'yemek siparişi', 'paketle götür',
    'kurye yemek', 'karton yemek kutusu', 'artan yemeği paketle', 'dışarıdan söylemek',
    'noodle kutusu', 'yanında çubuk', 'hazır yemek',
  ],
};
