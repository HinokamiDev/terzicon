import { path } from '#draw';

export const about = {
  name: { en: 'Back in stock', tr: 'Stok bildirimi' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['restock alert', 'stock alert', 'notify me', 'available again'],
    tr: ['gelince haber ver', 'stok alarmı', 'tekrar stokta', 'yeniden stokta'],
  },
};

/** The box of the out of stock icon with a bell: it rings when the product is there again. */
export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 8.4, 0],
          [4, 2.2],
          [18, 2.2],
          [20, 8.4, 0],
          [20, 20.2],
          [2, 20.2],
        ],
        p,
      ),
    ],
    details: ['M2 8.4H20M11 2.2V8.4'],
    cutouts: ['M0 8.4H24M11 0V8.4'],
    gap: ['M17.4 10A5.2 5.2 0 0 1 22.6 15.2V24H11V18.6L12.2 16.4V15.2A5.2 5.2 0 0 1 17.4 10z'],
    solid: [
      'M17.4 11.4A3.7 3.7 0 0 1 21.1 15.1V17.2L22.2 19.4H12.6L13.7 17.2V15.1A3.7 3.7 0 0 1 17.4 11.4z',
      'M15.8 20.4H19A1.6 1.6 0 0 1 15.8 20.4z',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'back in stock', 'notify me', 'tell me when it returns', 'restock alert', 'available again',
    'email me when available', 'stock alert', 'waiting list', 'restocked',
    'remind me when it arrives', 'box and bell', 'in stock again', 'let me know', 'my size is back',
    'stock notification', 'alert me', 'it was sold out before', 'back on the shelves',
    'tell me when its back', 'ping me when available', 'new shipment arrived',
    'returned to store shelves', 'watch this item', 'sold out get notified', 'replenished',
    'waitlist me', 'missed it last time', 'my shoe size returned',
  ],
  tr: [
    'stok bildirimi', 'gelince haber ver', 'tekrar stokta', 'stoğa girince haber ver',
    'yeniden geldi', 'stok alarmı', 'bana haber ver', 'bedenim gelince söyle',
    'ürün gelince bildir', 'bekleme listesi', 'stoklar yenilendi', 'kutu ve zil',
    'haber listesine ekle', 'yine satışta', 'stok uyarısı', 'gelince mail at',
    'tükenmişti geldi mi', 'kaçırdığım ürün geri geldi', 'bedenim yoktu', 'raflara geri döndü',
    'gelince bana yaz', 'haberdar et beni', 'stoka girdi mi', 'restok', 'tekrar satışa çıktı',
    'yeni parti geldi', 'beklediğim ürün geldi', 'numaram gelince ara', 'ürün takip alarmı',
    'mal gelince çağır', 'tükendi haber verin',
  ],
};
