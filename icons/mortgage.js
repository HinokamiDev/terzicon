import { circle, path } from '#draw';

export const about = {
  name: { en: 'Mortgage', tr: 'Konut kredisi' },
  topic: 'Payment',
  sectors: ['finance', 'home'],
  words: {
    en: ['home loan', 'housing loan', 'house loan', 'mortgage rate'],
    tr: ['ev kredisi', 'mortgage', 'tutsat', 'ipotekli kredi'],
  },
};

/** The home icon with the interest rate instead of the door. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 2, 0.6],
          [21.4, 9.4, 0.6],
          [21.4, 22],
          [2.6, 22],
          [2.6, 9.4, 0.6],
        ],
        p,
      ),
    ],
    details: ['M15 9.8L9 17.8'],
    dots: [circle(8.8, 11, 1.6), circle(15.2, 16.6, 1.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'mortgage', 'home loan', 'buy a house on credit', 'housing loan', 'mortgage rate',
    'mortgage calculator', 'house interest rate', 'monthly house payment', 'first home',
    'refinance my house', 'property loan', 'house with percent', 'down payment for a house',
    'real estate financing', 'home financing', 'pay off the house', 'stop paying rent',
    'cannot afford a house', 'bank owns my house', 'apply for a mortgage', 'get preapproved',
    'fixed rate home loan', 'thirty year loan', 'mortgage broker', 'remortgage',
    'percent sign inside a house', 'borrow money for a house', 'home equity',
  ],
  tr: [
    'konut kredisi', 'ev kredisi', 'mortgage', 'krediyle ev al', 'ev almak istiyorum',
    'konut faizi', 'konut kredisi hesapla', 'kredili ev', 'peşinat', 'ipotek', 'ev taksiti',
    'krediye uygun ev', 'konut finansmanı', 'kira öder gibi ev', 'faiz oranı ev', 'yüzdeli ev',
    'ev için kredi', 'kiradan kurtulmak istiyorum', 'ev alacak param yok', 'banka evi ipotek etti',
    'morgıç', 'mesken kredisi', 'daire kredisi', 'ev kredimi başka bankaya taşı',
    'evin borcu bitmedi', 'ev üstünde yüzde işareti', 'çatının altında yüzde',
    'konut kredisi başvurusu', 'tapuda ipotek var', 'kredi ile daire', 'toki taksitle ev',
  ],
};
