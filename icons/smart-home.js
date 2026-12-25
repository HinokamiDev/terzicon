import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Smart home', tr: 'Akıllı ev' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['connected home', 'home automation', 'remote control home'],
    tr: ['evi uzaktan yönet', 'bağlı cihazlar', 'ev otomasyonu'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 2, 0.8],
          [22, 10.6, 0.6],
          [20, 12.4, 0],
          [20, 22],
          [4, 22],
          [4, 12.4, 0],
          [2, 10.6, 0.6],
        ],
        evenRadius(p, 1.8),
      ),
    ],
    details: ['M8 13.4A5.8 5.8 0 0 1 16 13.4', ...(p.simple ? [] : [])],
    dots: [circle(12, 17.2, 1.5)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'smart house', 'control lights from phone', 'connected devices', 'iot', 'house with wifi',
    'home assistant', 'voice controlled home', 'smart living', 'automate my home',
    'remote lights off', 'scenes and routines', 'smart building', 'app controls house',
    'did i leave it on', 'pair home device', 'wireless home control', 'domotics',
    'smart plugs and bulbs', 'intelligent home', 'tech enabled apartment',
  ],
  tr: [
    'akıllı ev sistemi', 'evi telefondan kontrol', 'ışıkları uzaktan kapat', 'wifi işaretli ev',
    'evim bağlansın', 'otomasyon', 'sesli komutla ev', 'akıllı cihazlar', 'ev asistanı',
    'internete bağlı ev', 'evdeki aletleri yönet', 'akıllı priz ve lamba', 'senaryo ayarla',
    'evden çıkınca kapansın', 'nesnelerin interneti', 'dijital ev', 'akıllı bina',
    'konforlu yaşam teknolojisi', 'uygulamadan evi yönet', 'uzaktan klima açmak',
    'ev teknolojileri', 'cihaz eşleştir evde', 'akıllı konut', 'ütüyü kapattım mı',
    'kablosuz ev kontrolü', 'akıllı yaşam',
  ],
};
