import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Toggle', tr: 'Aç kapat' },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['switch', 'on off', 'enable', 'turn on'],
    tr: ['anahtar düğmesi', 'etkinleştir', 'açık kapalı', 'kaydırmalı düğme'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5.6, 20, 12.8, { radius: 6.4 }), p)],
    dots: [circle(8.4, 12, 2.7)],
    selected: {
      dots: [circle(15.6, 12, 3.5)],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'toggle switch', 'disable', 'turn off', 'activate', 'deactivate', 'slider switch',
    'light switch', 'pill switch', 'on or off', 'active', 'inactive', 'switch on', 'switch off',
    'enable notifications', 'stop notifications', 'feature flag', 'setting switch', 'preference',
    'opt in', 'opt out', 'dark mode switch',
  ],
  tr: [
    'açma kapama anahtarı', 'şalter', 'elektrik düğmesi gibi', 'yana kayan düğme',
    'sağa sola kayan düğme', 'bildirimleri aç', 'bildirimleri kapat', 'özelliği aç',
    'özelliği kapat', 'devre dışı bırak', 'aktif et', 'pasif yap', 'açık mı kapalı mı',
    'karanlık modu aç', 'tercihimi değiştir', 'izin ver ya da verme', 'evet hayır düğmesi',
    'ayarı değiştir', 'hap biçimli düğme', 'içinde yuvarlak olan düğme', 'çerez tercihleri',
    'etkin', 'bunu kapatmak istiyorum', 'çalışsın mı', 'seçeneği aç',
  ],
};
