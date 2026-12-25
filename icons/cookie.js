import { circle } from '#draw';

export const about = {
  name: { en: 'Cookie', tr: 'Çerez' },
  topic: 'Account and security',
  sectors: ['core'],
  words: { en: ['cookie settings'], tr: ['çerez ayarları', 'çerez tercihleri'] },
};

export function draw(p) {
  return {
    body: [
      'M12.6 2A10 10 0 1 0 22 11.4A3.6 3.6 0 0 1 17.6 8.4A3.4 3.4 0 0 1 14 5.4A3.6 3.6 0 0 1 12.6 2z',
    ],
    dots: p.simple
      ? [circle(8.6, 10, 1.5), circle(13, 15.4, 1.5)]
      : [
          circle(8.8, 8.8, 1.3),
          circle(8.2, 14.4, 1.3),
          circle(13.2, 12.4, 1.3),
          circle(14.8, 17, 1.3),
        ],
  };
}

export const options = { maxWeight: 2.2 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'cookie', 'cookies', 'cookie settings', 'cookie preferences', 'cookie policy', 'accept cookies',
    'biscuit', 'cookie consent', 'chocolate chip cookie', 'tracking consent', 'privacy choices',
    'bitten cookie', 'snack', 'stop tracking me', 'reject all', 'only necessary', 'gdpr',
    'manage consent', 'why this popup', 'data permissions', 'treat with chips', 'sweet baked round',
    'what do you store', 'ad tracking', 'opt out',
  ],
  tr: [
    'çerez', 'çerezler', 'kurabiye', 'çerez ayarları', 'çerez tercihleri', 'çerez politikası',
    'çerezleri kabul et', 'çerez izni', 'bisküvi', 'çikolatalı kurabiye', 'gizlilik tercihleri',
    'takip izni', 'ısırılmış kurabiye', 'tatlı atıştırmalık', 'bu uyarı niye çıkıyor',
    'beni izlemeyin', 'hepsini reddet', 'sadece gerekli olanlar', 'izin vermek istemiyorum', 'kvkk',
    'takip edilmek istemiyorum', 'cookie ayarı', 'damla çikolatalı', 'üstü noktalı yuvarlak',
    'veri izni', 'site beni tanıyor mu', 'sitede tutulan küçük dosya', 'çayın yanına',
    'kabul et ya da reddet', 'izinleri yönet',
  ],
};
