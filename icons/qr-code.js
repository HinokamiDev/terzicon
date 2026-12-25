import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'QR code', tr: 'QR kod' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['scan code', 'scan me', 'square barcode', 'qr'],
    tr: ['karekod', 'kodu okut', 'kare kod okut', 'telefonla tarat'],
  },
  aliases: { sfSymbols: ['qrcode'] },
};

export function draw(p) {
  const k = [
    [2.4, 2.4],
    [13.6, 2.4],
    [2.4, 13.6],
  ];
  const q = (x, y, a = 2.6) => path(rect(x, y, a, a), noRadius(p));
  return {
    body: k.map(([x, y]) => path(rect(x, y, 8, 8), evenRadius(p, 1.4))),
    dots: p.simple ? null : k.map(([x, y]) => q(x + 3.1, y + 3.1, 1.8)),
    solid: p.simple
      ? [q(13.6, 13.6, 3.2), q(18.4, 18.4, 3.2)]
      : [q(13.6, 13.6), q(19, 13.6), q(16.3, 16.3), q(13.6, 19), q(19, 19)],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'scan qr', 'scan with phone', 'point your camera', 'scan to pay', 'scan to download',
    'scan to open', 'scan the menu', 'qr menu', 'black and white squares', 'square with dots',
    'pixel square', 'matrix code', '2d barcode', 'barcode', 'code to scan', 'open on phone',
    'scan to log in', 'show code', 'camera code', 'return code', 'quick response',
  ],
  tr: [
    'kamerayla okut', 'kamerayı tut', 'telefonu tut', 'siyah beyaz kareler', 'kareli barkod',
    'karışık kareli resim', 'noktalı kare', 'barkod okut', 'barkod tara', 'kod tara', 'kodu tara',
    'kodla gir', 'menüyü telefondan gör', 'masadaki kod', 'kodla öde', 'karekodla ödeme',
    'qr ile öde', 'qr menü', 'uygulamayı kodla indir', 'kodu göster', 'kargo kodunu okut',
    'iade kodu okut', 'bilet karekodu', 'telefona aktar', 'hızlı giriş kodu',
    'sayfayı telefonda aç',
  ],
};
