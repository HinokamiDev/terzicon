import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Car battery', tr: 'Akü' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['car battery', '12 volt', 'jump start', 'battery terminals'],
    tr: ['akü değişimi', 'akü bitti', 'artı eksi kutup', 'akü takviyesi'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 6.8, 20, 13.8), evenRadius(p, 2))],
    solid: [
      path(rect(4.6, 3.6, 4.4, 4), evenRadius(p, 0.8)),
      path(rect(15, 3.6, 4.4, 4), evenRadius(p, 0.8)),
    ],
    details: ['M5.6 13.6H9.8M14.2 13.6H18.4M16.3 11.5V15.7'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'vehicle battery', 'auto battery', 'dead battery', 'flat battery', 'car wont start',
    'engine wont crank', 'boost the battery', 'jumper cables', 'battery charge',
    'battery replacement', 'battery test', 'box with plus and minus', 'lead acid',
    'battery warning light', 'left the lights on', 'charging system', 'new battery fitted',
    'starter battery', 'accumulator',
  ],
  tr: [
    'akü', 'oto aküsü', 'araba pili', 'aracın pili', 'akü boşaldı', 'araba çalışmıyor',
    'marş basmıyor', 'kontak dönüyor ama çalışmıyor', 'akü şarjı', 'akü takviye kablosu',
    'akü ölçümü', 'akü fiyatı', 'kutup başı', 'üstünde iki başlık olan kutu',
    'artı eksi yazan kutu', 'elektrik aksamı', 'şarj dinamosu uyarısı', 'akü uyarı lambası',
    'farlar açık kalmış', 'soğukta çalışmadı', 'yeni akü tak', 'takviye istiyorum',
    'yolda kaldım elektrik bitti', 'on iki volt', 'akümülatör',
  ],
};
