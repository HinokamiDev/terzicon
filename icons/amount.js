import { evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Amount', tr: 'Miktar' },
  topic: 'Cart and product',
  sectors: ['cosmetics', 'home'],
  words: {
    en: ['milliliters', 'content', 'net content'],
    tr: ['ml', 'mililitre', 'gramaj', 'içindeki miktar', 'hacim ml'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 3, 0.4],
          [17, 3, 0.5],
          [17, 21.5],
          [5, 21.5],
          [5, 7, 0.6],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    details: ['M16.4 8.2H12.6', 'M16.4 12.2H11', 'M16.4 16.2H12.6'],
    lines: [
      line(
        [
          [16.4, 7.2],
          [22 - half, 7.2],
          [22 - half, 15.6],
          [16.4, 15.6],
        ],
        evenRadius(p, 2.6),
      ),
    ],
  };
}

export const options = { maxWeight: 2.4 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'volume', 'millilitre', 'milliliter', 'net content', 'quantity', 'contents', 'bottle size',
    'amount of product', 'fluid amount', 'measuring cup', 'fill volume', 'net weight volume',
    'how much is inside', 'travel size', 'full size bottle', 'fluid ounces', 'how many uses',
    'cabin friendly size', 'fl oz', 'beaker', 'big or small bottle', 'how much liquid', 'litres',
    'amount in bottle',
  ],
  tr: [
    'miktar', 'mililitre', 'ml', 'gramaj', 'net miktar', 'içindeki miktar', 'kaç ml', 'şişe boyu',
    'ürün hacmi', 'içerik miktarı', 'ölçü kabı', 'sıvı miktarı', 'ne kadar var içinde', 'litre',
    'dolum miktarı', 'küçük şişe mi büyük mü', 'kaç kullanımlık', 'ne kadar çıkıyor içinden',
    'seyahat boyu', 'elli mililitre', 'kabın üstündeki çizgi', 'cc', 'ölçek', 'hacim ml',
    'şişe kaç mililitre', 'kaç cl', 'ambalaj boyutu ml', 'uçağa alınır mı şişe', 'ekonomik boy',
    'büyük boy şişe', 'sıvı ölçüsü',
  ],
};
