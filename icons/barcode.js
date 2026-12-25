import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Barcode', tr: 'Barkod' },
  topic: 'Cart and product',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['product code', 'upc', 'ean'],
    tr: ['çizgili kod', 'ürün kodu', 'barkod numarası'],
  },
  aliases: { sfSymbols: ['barcode'] },
};

export function draw(p) {
  return {
    solid: [
      [2, 2.4],
      [6, 1.4],
      [9, 2.8],
      [13.4, 1.4],
      [16.4, 1.4],
      [19.4, 2.6],
    ].map(([x, w]) => path(rect(x, 4, w, 16), evenRadius(p, 0.4))),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scan barcode', 'barcode scanner', 'vertical lines', 'black and white stripes',
    'lines on the package', 'code at checkout', 'scan the item', 'scan to check price',
    'sku number', 'item number', 'inventory scan', 'price tag code', 'scan with camera',
    'add by scanning', 'search by barcode', 'product id', 'beep at the till', 'label code',
    'stock keeping', 'article number',
  ],
  tr: [
    'barkod okut', 'barkod tara', 'barkod okuyucu', 'kasada okutulan çizgiler', 'dikey çizgiler',
    'siyah beyaz çizgiler', 'paketin üstündeki çizgiler', 'altında numara olan çizgiler',
    'ürünün numarası', 'stok kodu', 'sku', 'isbn', 'seri çizgileri', 'etiket kodu',
    'fiyat etiketindeki kod', 'fiyatını öğrenmek için okut', 'kameraya göster okusun',
    'ürünü tanıt', 'barkodla ara', 'barkodla ekle', 'kasadan geçir', 'bip sesiyle okunan',
    'envanter sayımı', 'etiket basma', 'ürün kimliği', 'parça numarası',
  ],
};
