import { line } from '#draw';

export const about = {
  name: { en: 'Scan code', tr: 'Tara' },
  label: { en: 'Scan code', tr: 'Kodu tara' },
  topic: 'Cart and product',
  sectors: ['shopping'],
  words: {
    en: ['scan', 'barcode', 'qr code', 'scanner'],
    tr: ['barkod', 'barkod okut', 'karekod', 'kod tara'],
  },
  aliases: { sfSymbols: ['barcode.viewfinder'] },
};

export function draw(p) {
  const half = p.weight / 2;
  const a = 2 + half;
  const b = 22 - half;
  return {
    lines: [
      line(
        [
          [a, 7.6],
          [a, a],
          [7.6, a],
        ],
        p,
      ),
      line(
        [
          [16.4, a],
          [b, a],
          [b, 7.6],
        ],
        p,
      ),
      line(
        [
          [b, 16.4],
          [b, b],
          [16.4, b],
        ],
        p,
      ),
      line(
        [
          [7.6, b],
          [a, b],
          [a, 16.4],
        ],
        p,
      ),
      'M7.6 7.4V16.6M12 7.4V16.6M16.4 7.4V16.6',
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scan code', 'scan', 'barcode', 'qr code', 'scanner', 'scan barcode', 'scan qr', 'code reader',
    'product code', 'upc', 'ean', 'scan with camera', 'viewfinder barcode', 'beep at the till',
    'black lines on box', 'point camera at code', 'square pattern code', 'find by code',
    'open menu with phone', 'read the label', 'zebra stripes', 'scan to pay', 'scan the product',
    'camera code',
  ],
  tr: [
    'tara', 'barkod', 'barkod okut', 'karekod', 'kare kod okut', 'kod tara', 'barkod okuyucu',
    'kamerayla okut', 'ürünü okut', 'dikey çizgiler', 'tarayıcı', 'kodu kameraya göster',
    'etiketi okut', 'qr tarat', 'fiyatını kasadaki gibi öğren', 'üstündeki siyah çizgiler',
    'kamerayı koda tut', 'bip', 'ürün kodu ara', 'siyah beyaz kare desen', 'menüyü telefondan aç',
    'qr', 'kasiyer aleti', 'numarayı yazmadan bul', 'etiketteki çizgili kod', 'sku',
    'telefonu okut', 'kutunun arkasındaki kod', 'ürünü kamerayla bul', 'kasada okutulan',
    'kodla öde',
  ],
};
