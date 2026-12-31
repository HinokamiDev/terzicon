import { round } from '#draw';

export const about = {
  name: { en: 'Waffle', tr: 'Waffle' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: {
    en: ['waffles', 'belgian waffle', 'gofre', 'waffle iron'],
    tr: ['vafıl', 'belçika waffle', 'waffle makinesi', 'vafel'],
  },
};

/** Round waffle with deep pockets; the bite keeps it from being a globe or a grill. */
export function draw(p) {
  const h = p.weight / 2;
  const at = p.simple ? [9, 15.4] : [7.4, 12, 16.6];
  const reach = (v) => round(Math.sqrt(100 - (v - 12) ** 2) - h);
  // Where the bite cuts the first row short and the last column.
  const [right, top] = p.simple ? [16.6, 7.7] : [15.2, 9.1];
  return {
    body: [
      'M13.2 2.1C12.6 4 13.4 5.6 15 6C15 8 16.4 9.4 18.2 9.2C18.6 11 20 11.8 21.9 11.4A10 10 0 1 1 13.2 2.1z',
    ],
    fineLines: at.flatMap((v, i) => [
      `M${v} ${i === at.length - 1 ? round(top + h) : 12 - reach(v)}V${12 + reach(v)}`,
      `M${12 - reach(v)} ${v}H${i ? 12 + reach(v) : round(right - h)}`,
    ]),
    selected: { fineLines: null, details: at.flatMap((v) => [`M${v} 0V24`, `M0 ${v}H24`]) },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'breakfast waffle', 'dessert waffle', 'waffle maker', 'waffle shop', 'waffle batter',
    'syrup waffle', 'chicken and waffles', 'square waffle', 'waffle with chocolate',
    'waffle with fruit', 'frozen waffle', 'grid pattern pastry', 'brunch', 'sweet breakfast',
    'pastry with squares', 'waffle bar', 'square holes batter', 'syrup breakfast', 'brussels',
    'toaster breakfast', 'hotel breakfast', 'chocolate and strawberries', 'crispy grid cake',
    'eggo', 'dessert cafe',
  ],
  tr: [
    'vafıl tatlısı', 'meyveli waffle', 'çikolatalı waffle', 'wafflecı', 'kare desenli hamur',
    'kareli tatlı', 'ızgara desenli tatlı', 'sahilde waffle', 'bebek waffle', 'üstü çikolatalı',
    'muzlu çilekli', 'brunch tatlısı', 'sıcak hamur tatlısı', 'waffle hamuru', 'pekmezli waffle',
    'tatlıcı', 'kahvaltı tatlısı', 'kareli hamur', 'petek desenli hamur', 'çikolatalı meyveli',
    'üstüne nutella sürülen', 'ızgara desenli', 'ortaköy', 'muzlu çilekli çikolatalı',
    'belçika tatlısı', 'kare kare girintili', 'bebek sahilinde yenen', 'üstü meyveli tatlı',
    'kafe tatlısı',
  ],
};
