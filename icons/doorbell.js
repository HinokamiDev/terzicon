import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Doorbell', tr: 'Kapı zili' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'home'],
  words: {
    en: ['door buzzer', 'video doorbell', 'ring the bell'],
    tr: ['zil', 'kapı kamerası', 'görüntülü zil'],
  },
};

/** A finger on the button next to the door, and the ring; a bell alone would be a notification. */
export function draw(p) {
  return {
    body: [path(rect(2, 2, 12.6, 20), evenRadius(p, 3))],
    holes: [circle(8.3, 8.4, 2.9)],
    solid: [
      'M9 12.6C8.1 11.2 8.4 9.6 9.6 8.8C10.8 8 12.3 8.3 13.1 9.5L15.4 13C16.2 12.4 17.4 12.6 18 13.6C18.9 13.1 20 13.4 20.6 14.3C21.6 15.8 22 17 22 18.6V22H15.2C14.6 22 14.1 21.6 13.8 21z',
    ],
    gap: [
      'M7.8 13.4C6.4 11.2 6.9 8.8 8.8 7.5C10.7 6.2 13.1 6.8 14.4 8.7L15.8 11C17 10.8 18 11.2 18.8 12C20 12 21 12.4 24 16V24H14.6C13.6 23.6 13 22.8 12.4 22z',
    ],
    lines: ['M17.8 3.6C18.8 5.2 19.2 7 18.8 8.8'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'doorbell', 'door bell', 'ring the bell', 'door buzzer', 'video doorbell', 'doorbell camera',
    'smart doorbell', 'someone at the door', 'who is at the door', 'visitor', 'press the button',
    'intercom', 'entry phone', 'ding dong', 'front door button', 'courier is here',
    'wireless doorbell', 'bell is not working', 'anyone home', 'button next to the door', 'chime',
    'dont ring baby sleeping', 'please ring', 'trick or treat', 'knock knock', 'ringer',
    'door chime', 'see who is outside', 'apartment buzzer', 'ring and run',
  ],
  tr: [
    'kapı zili', 'zil', 'zile bas', 'kapı çalıyor', 'görüntülü zil', 'kameralı zil',
    'akıllı kapı zili', 'kapıda biri var', 'kim o', 'kapıya geldiler', 'misafir geldi', 'diyafon',
    'düğmeli zil', 'ding dong', 'zil düğmesi', 'kurye kapıda', 'kablosuz zil', 'zil çalışmıyor',
    'apartman zili', 'bakar mısınız kapıya', 'evde misiniz', 'kapının yanındaki düğme',
    'basınca öten düğme', 'çıngırak', 'kapı otomatiği', 'zile basma bebek uyuyor', 'zile basmayın',
    'zil sesi seçenekleri', 'kapımız çalınca haber ver', 'interkom', 'kapı önü kamerası',
    'zili tamir ettir', 'daire zilleri',
  ],
};
