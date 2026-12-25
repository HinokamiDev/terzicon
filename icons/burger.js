import { capInset, circle, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Burger', tr: 'Hamburger' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['hamburger', 'cheeseburger', 'fast food', 'takeaway'],
    tr: ['köfte ekmek', 'paket servis', 'büfe'],
  },
};

export function draw(p) {
  return {
    body: [
      'M3 9.6C3 5 7 2.4 12 2.4S21 5 21 9.6z',
      path(
        [
          [3, 15.4, 0.3],
          [21, 15.4, 0.3],
          [21, 21.4],
          [3, 21.4],
        ],
        evenRadius(p, 2.8),
      ),
    ],
    lines: [`M${round(2 + capInset(p))} 12.5H${round(22 - capInset(p))}`],
    dots: p.simple ? null : [circle(9.4, 6.2, 0.95), circle(14, 5.8, 0.95)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'meat in a bun', 'beef patty', 'patty', 'bun with sesame', 'burger and fries', 'combo meal',
    'quick bite', 'grab something to eat', 'craving a burger', 'junk food', 'order food',
    'food delivery', 'takeout', 'to go', 'drive through', 'street food', 'chicken burger',
    'veggie burger', 'burger joint', 'lunch deal', 'sandwich with meat',
  ],
  tr: [
    'hamburgerci', 'canım hamburger çekti', 'karnım zil çalıyor', 'hızlı bir şeyler yemek',
    'hızlı yemek', 'iki ekmek arası köfte', 'ekmek arası', 'susamlı ekmek',
    'yuvarlak ekmek arası et', 'köfteli sandviç', 'peynirli burger', 'çizburger', 'tavuk burger',
    'patates kızartması yanında', 'menü sipariş et', 'eve yemek söyle', 'öğle arası yemeği',
    'abur cubur', 'sokak lezzeti', 'marul domates köfte', 'restoranlardan sipariş', 'gel al',
    'sağlıksız yemek', 'ızgara köfte', 'doyurucu menü', 'al götür',
  ],
};
