import { mirrorPath } from '#draw';

export const about = {
  name: { en: 'Lobster', tr: 'Istakoz' },
  topic: 'Food and drink',
  sectors: ['food', 'travel'],
  words: {
    en: ['crustacean', 'crayfish', 'shellfish', 'langouste'],
    tr: ['langust', 'kerevit', 'kabuklu', 'deniz mahsulü'],
  },
};

/** From above: two heavy pincers on a long ringed body with a fan at the end. */
export function draw(p) {
  // The pincers lean outward and the head sits low, which leaves air between them.
  const claw =
    'M4.9 9.8C2.6 8.8 1.5 6.8 1.9 4.6C2.2 3.2 3.2 2.1 4.5 1.7L4.8 1.9C4.5 3 4.7 4.2 5.2 5.2C6 4.3 7 3.8 8.4 3.6C9 6.4 7.6 9.2 4.9 9.8z';
  const arm = 'M4.2 9C4 11.6 5.4 12.6 8.4 12.6';
  const legs = p.simple ? ['M9 16L5.6 16.6'] : ['M8.8 14.4L5 15', 'M9.2 16.8L6 17.8'];
  return {
    body: [
      'M12 8.6C14.8 8.6 16.4 10.2 16.4 12.8C16.4 15.4 15.4 17.4 14.8 19.4H9.2C8.6 17.4 7.6 15.4 7.6 12.8C7.6 10.2 9.2 8.6 12 8.6z',
    ],
    solid: [
      claw,
      mirrorPath(claw),
      'M9.6 18.4H14.4L18.6 19.8C18.2 21.6 16.6 22.6 14.6 22L12 20.8L9.4 22C7.4 22.6 5.8 21.6 5.4 19.8z',
    ],
    lines: [arm, mirrorPath(arm)],
    fineLines: [...legs, ...legs.map(mirrorPath)],
    details: p.simple ? null : ['M8.8 15.6H15.2'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'lobster', 'crustacean', 'claws', 'shellfish', 'crayfish', 'pincers', 'seafood restaurant',
    'fine dining', 'bisque', 'red shellfish', 'lobster roll', 'lobster tail', 'boiled lobster',
    'langouste', 'expensive seafood', 'crawfish boil', 'big claws', 'fancy dinner',
    'live lobster tank', 'big red claws', 'fan shaped tail', 'giant shrimp', 'maine seafood',
    'butter and shell', 'luxury restaurant', 'long antennae', 'cracked open at table',
    'red when cooked', 'she is your lobster',
  ],
  tr: [
    'ıstakoz', 'kırmızı kabuklu', 'kıskaçlı hayvan', 'deniz mahsulü', 'kabuklu deniz canlısı',
    'kerevit', 'lüks yemek', 'iki kıskaç', 'ıstakoz yemeği', 'akvaryum ıstakozu',
    'haşlanmış ıstakoz', 'uzun antenli', 'istakoz', 'ıstakoz kuyruğu', 'pahalı deniz ürünü',
    'kocaman kıskaçlı', 'ıstakoz çorbası', 'özel akşam yemeği', 'uzun gövdeli deniz böceği',
    'kuyruğu yelpaze gibi', 'sofrada kırılarak yenen', 'tereyağlı deniz ürünü', 'canlı haşlanan',
    'zengin sofrası', 'kıskaçları bantlı', 'karidesin büyüğü', 'deniz böceği', 'balık restoranı',
    'pahalı restoran', 'makaslı kırmızı kabuklu', 'uzun bıyıklı kabuklu', 'friends dizisi',
  ],
};
