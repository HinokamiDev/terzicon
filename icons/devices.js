import { circle, line, path, rect } from '#draw';

export const about = {
  name: { en: 'Devices', tr: 'Cihazlar' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: {
    en: ['multiple devices', 'all devices', 'responsive', 'desktop and mobile', 'my devices'],
    tr: ['bütün cihazlar', 'bilgisayar ve telefon', 'uyumlu cihazlar', 'cihazlarım'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(13.4, 8.6, 8.6, 13.4), p)],
    lines: [
      line(
        [
          [10.8, 15.4 - half],
          [2 + half, 15.4 - half],
          [2 + half, 3 + half],
          [19 - half, 3 + half],
          [19 - half, 6],
        ],
        p,
      ),
      `M${p.roundCaps ? 4 + half : 4} ${20 - half}H10.8`,
    ],
    dots: p.simple ? null : [circle(17.7, 18.6, 1.1)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'works on my phone', 'use on another device', 'sign out of other devices', 'works everywhere',
    'phone and computer together', 'manage devices', 'add a device', 'how many devices',
    'electronics', 'gadgets', 'tablet and phone', 'desktop and phone', 'devices', 'multi device',
    'responsive', 'cross platform', 'my devices', 'connected devices', 'desktop and mobile',
    'compatible devices', 'signed in devices', 'screens', 'sync devices', 'mobile friendly',
  ],
  tr: [
    'telefonumdan da açabilir miyim', 'başka cihazdan gir', 'telefonda da çalışır mı',
    'hangi cihazlarda kullanılır', 'diğer cihazlardan çıkış yap', 'hesabıma kim girmiş',
    'tablette de olur mu', 'kaç cihazda kullanılır', 'elektronik aletler',
    'ekran ve telefon yan yana', 'teknoloji ürünleri', 'cihaz ekle', 'cihaz yönetimi',
    'kayıtlı cihazlar', 'elektronik', 'cihazlar', 'tüm cihazlar', 'cihazlarım',
    'bilgisayar ve telefon', 'her ekranda çalışır', 'duyarlı tasarım', 'mobil uyumlu',
    'çoklu cihaz', 'cihazları eşitle', 'bağlı cihazlar', 'ekranlar', 'masaüstü ve mobil',
    'oturum açık cihazlar', 'uyumlu cihazlar', 'iki ekran',
  ],
};
