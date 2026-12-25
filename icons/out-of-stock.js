import { path, ray, round } from '#draw';

export const about = {
  name: { en: 'Out of stock', tr: 'Stokta yok' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['sold out', 'unavailable', 'no stock', 'none left'],
    tr: ['tükendi', 'stok yok', 'stokta kalmadı', 'mevcut değil'],
  },
};

/** The box of the return icon, struck through; the restocked one has a bell. */
export function draw(p) {
  const strike = ray(12, 12, 45, -15, 15, p.weight + 2.6);
  return {
    body: [
      path(
        [
          [2.4, 8.8, 0],
          [4.6, 2.4],
          [19.4, 2.4],
          [21.6, 8.8, 0],
          [21.6, 21.6],
          [2.4, 21.6],
        ],
        p,
      ),
    ],
    details: [p.simple ? 'M2.4 8.8H21.6' : 'M2.4 8.8H21.6M12 2.4V8.8'],
    cutouts: ['M0 8.8H24M12 0V8.8'],
    gap: [strike],
    lines: [p.roundCaps ? 'M3.4 3.4L20.6 20.6' : 'M2.8 2.8L21.2 21.2'],
    // Filled, the end of the lid beside the line would be a loose splinter.
    selected: { gap: [strike, `M0 2H6V${round(9 - p.weight / 2)}H0z`] },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'out of stock', 'sold out', 'not available', 'none left', 'no stock', 'all gone',
    'currently unavailable', 'temporarily out of stock', 'product is finished', 'cannot buy it',
    'empty stock', 'my size is sold out', 'ran out', 'item unavailable', 'box crossed out',
    'stock is zero', 'too late it is gone', 'empty shelf', 'shelves are empty', 'discontinued',
    'oos', 'back ordered', 'cannot add to cart', 'we ran out', 'nothing in the warehouse',
    'crossed out parcel', 'supply shortage', 'no longer available',
  ],
  tr: [
    'stokta yok', 'tükendi', 'stok yok', 'kalmadı', 'ürün bitmiş', 'geçici olarak yok',
    'satın alınamıyor', 'bedenim tükenmiş', 'stok bitti', 'mevcut değil', 'elimizde kalmadı',
    'stok sıfır', 'ürün mevcut değil', 'şu an yok', 'üstü çizili kutu', 'tükenen ürünler',
    'depoda yok', 'geç kaldım bitmiş', 'son ürün de gitti', 'raflar boş', 'yok satıyor',
    'malı kalmamış', 'tedarik edilemiyor', 'üretimi durdu', 'numaram kalmamış',
    'sepete ekleyemiyorum', 'boş koli', 'çarpılı koli', 'satışa kapalı',
    'ürün geçici temin edilemiyor', 'yeni parti bekleniyor', 'stokları tükettik', 'elde yok',
  ],
};
