import { ellipse } from '#draw';

export const about = {
  name: { en: 'Potato', tr: 'Patates' },
  topic: 'Food and drink',
  sectors: ['food'],
  words: { en: ['spud', 'tuber', 'tater'], tr: ['kumpir', 'yumru', 'kök sebze'] },
};

export function draw(p) {
  const eye = (x, y, turn) => ellipse(1.5, 0.95, turn, x, y);
  return {
    // Long and uneven, with sunken eyes; a round one would be a cookie.
    body: [
      'M3.2 11C4.4 7.8 7.6 7.4 10.4 5.8C13.4 4 16.6 2.8 19.4 4.6C22.2 6.4 22.6 9.8 21.4 12.6C20.2 15.6 17.2 16.4 14.4 18C11.4 19.8 8.2 21.6 5 19.8C1.8 18 2 14.2 3.2 11z',
    ],
    dots: p.simple
      ? [eye(8.6, 11.8, -40), eye(16.4, 9.2, 25), eye(9.2, 16.8, 10)]
      : [
          eye(8, 11.4, -40),
          eye(16.8, 7.6, 25),
          eye(17, 12.2, -45),
          eye(12.4, 12, 15),
          eye(7.4, 16.6, 30),
        ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'potato', 'spud', 'vegetable', 'tuber', 'root vegetable', 'starch', 'produce', 'baked potato',
    'groceries', 'fries ingredient', 'tater', 'crop', 'mashed potatoes', 'sack of potatoes',
    'dug from the ground', 'roast potatoes', 'couch potato', 'sweet potato', 'aloo', 'spuds',
    'jacket potato', 'hash browns', 'peel potatoes', 'sprouting eyes', 'brown lumpy vegetable',
    'potato salad', 'chips ingredient', 'idaho', 'mr potato head', 'potato quality photo',
  ],
  tr: [
    'patates', 'kumpir', 'sebze', 'kartol', 'yumru', 'manav', 'çiğ patates', 'pazar sebzesi',
    'nişasta', 'haşlama', 'tarım ürünü', 'kök sebze', 'erzak', 'fırında patates', 'patates püresi',
    'bir çuval patates', 'topraktan çıkan', 'taze patates', 'tatlı patates', 'patatis', 'gumpir',
    'patates soyuyorum', 'nişastalı sebze', 'köy patatesi', 'niğde patatesi', 'elma dilim patates',
    'haşlanmış patates', 'patates salatası', 'filizlenmiş patates', 'patates köftesi',
    'közde patates', 'ortaköyde yenen', 'toprak kokan sebze', 'kumpirci',
  ],
};
