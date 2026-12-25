import { path } from '#draw';

export const about = {
  name: { en: 'Warehouse', tr: 'Depo' },
  hint: { en: 'The building where stock is kept.', tr: 'Ürünün durduğu bina.' },
  topic: 'Orders and delivery',
  sectors: ['automotive', 'logistics'],
  words: { en: ['storage', 'garage'], tr: ['ambar', 'stok deposu', 'yedek parça deposu'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 8.6, 0.6],
          [12, 2.6, 0.6],
          [22, 8.6, 0.6],
          [22, 21.4],
          [2, 21.4],
        ],
        p,
      ),
    ],
    details: ['M7 21.4V12.4H17V21.4', ...(p.simple ? [] : ['M7 16.8H17'])],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'warehouse', 'storage', 'depot', 'storehouse', 'stockroom', 'inventory', 'fulfilment centre',
    'depository', 'stock', 'logistics hub', 'storage facility', 'parts warehouse',
    'where is it stocked', 'is it in stock', 'goods kept here', 'big shed', 'ships from here',
    'storage unit', 'loading bay', 'store my stuff', 'bulk storage', 'building full of boxes',
    'distribution shed', 'where orders are packed',
  ],
  tr: [
    'depo', 'ambar', 'antrepo', 'stok deposu', 'yedek parça deposu', 'lojistik merkezi', 'stok',
    'ürünler nerede tutuluyor', 'depolama', 'hangar', 'depo binası', 'stok durumu binası',
    'kolilerin durduğu yer', 'ardiye', 'elinizde var mı', 'malı nereden yolluyorsunuz',
    'geniş kapılı bina', 'raflı büyük bina', 'eşya koyulan yer', 'mahzen', 'stok yeri',
    'hangi şehirden çıkıyor', 'toptan mal yeri', 'sanayi tipi bina', 'emanet eşya',
    'eşyamı saklamak istiyorum', 'ürünler burada bekliyor', 'mal kabul',
    'siparişin hazırlandığı yer', 'kiler',
  ],
};
