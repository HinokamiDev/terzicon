import { circle, line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Bestseller', tr: 'Çok satan' },
  topic: 'Price and offers',
  sectors: ['shopping', 'books'],
  words: {
    en: ['best seller', 'top seller', 'number one', 'most popular'],
    tr: ['en çok satan', 'bir numara', 'çok satanlar', 'en popüler'],
  },
};

/** First place on a rosette. */
export function draw(p) {
  const tail = [
    [6.6, 15.4],
    [10.8, 17.4],
    [9.2, 22.4],
    [7.2, 20.4],
    [4.4, 20.6],
  ];
  return {
    body: [circle(12, 9.6, 7.6)],
    details: [
      line(
        [
          [10, 7.6],
          [12.4, 6],
          [12.4, 13.2],
        ],
        noRadius(p),
      ),
    ],
    solid: [tail, tail.map(([x, y]) => [24 - x, y])].map((points) => path(points, noRadius(p))),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bestseller', 'best seller', 'top seller', 'most sold', 'number one', 'most popular',
    'first place', 'everyone is buying it', 'best selling books', 'top of the list',
    'our number one', 'popular products', 'first prize', 'hit product', 'customers choice',
    'winner ribbon', 'ranking first', 'what do most people buy', 'not sure what to pick',
    'flying off the shelves', 'selling like hot cakes', 'crowd favorite', 'shop best sellers',
    'most ordered', 'badge with number one', 'top pick this month', 'chart topper',
    'most loved items',
  ],
  tr: [
    'çok satan', 'en çok satan', 'çok satanlar', 'bir numara', 'en popüler', 'herkes bunu alıyor',
    'çok satan kitaplar', 'listenin birincisi', 'birinci', 'birincilik', 'en çok tercih edilen',
    'popüler ürünler', 'birincilik kurdelesi', 'haftanın birincisi', 'satış rekoru', 'gözde ürün',
    'en çok alınan', 'en çok hangisi gidiyor', 'ne alacağımı bilemedim',
    'herkesin aldığından istiyorum', 'kapış kapış giden', 'peynir ekmek gibi satılıyor',
    'yok satan ürün', 'bestseler', 'best seller ürünler', 'çok satanlar rafı', 'liste başı',
    'üstünde bir yazan rozet', 'en çok sipariş edilen', 'ayın en çok satanı',
    'müşterilerin favorisi', 'en çok okunan kitap',
  ],
};
