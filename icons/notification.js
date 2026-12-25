import { path, round } from '#draw';

export const about = {
  name: { en: 'Notification', tr: 'Bildirimler' },
  label: { en: 'Notifications', tr: 'Bildirimler' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['notifications', 'bell', 'alert'],
    tr: ['bildirim', 'bildirim tercihleri', 'duyuru tercihleri', 'uyarı', 'zil'],
  },
  aliases: { sfSymbols: ['bell'] },
};

export function draw(p) {
  const low = round(22 - p.weight / 2); // the clapper touches the edge at any weight
  return {
    body: [
      path(
        [
          [3.2, 17.8, 0.8],
          [5.4, 14.8, 0.5],
          [5.4, 2, { radius: 6.6 }],
          [18.6, 2, { radius: 6.6 }],
          [18.6, 14.8, 0.5],
          [20.8, 17.8, 0.8],
        ],
        p,
      ),
    ],
    linesDefault: [`M9 20.2C9.7 21.2 10.7 ${low} 12 ${low}C13.3 ${low} 14.3 21.2 15 20.2`],
    solidSelected: ['M8.6 19.6H15.4C14.9 21.1 13.6 22 12 22C10.4 22 9.1 21.1 8.6 19.6z'],
  };
}

export const options = {
  maxWeight: 2.5,
  notification: true,
  underSign: { linesDefault: null, solidSelected: null },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'notification', 'notifications', 'bell', 'alert', 'reminder', 'notify me', 'announcements',
    'notification settings', 'ring bell', 'subscribe to alerts', 'updates', 'let me know',
    'back in stock alert', 'dont want to miss it', 'too many alerts', 'keep me posted', 'doorbell',
    'school bell', 'ding', 'whats new', 'red dot number', 'tell me when ready', 'stay informed',
  ],
  tr: [
    'bildirimler', 'bildirim', 'zil', 'çan', 'uyarı zili', 'bildirim tercihleri', 'duyurular',
    'alarm', 'haber ver', 'hatırlatıcı', 'gelince bana haber ver', 'yeni ne var', 'bildirim aç',
    'duyuru tercihleri', 'çıngırak', 'stok gelince söyle', 'kaçırmak istemiyorum', 'haberim olsun',
    'çok mesaj geliyor kapat', 'siparişten haberdar et', 'kapı zili', 'okul zili', 'kampana',
    'sesli uyarı', 'yeni bir şey mi var', 'beni uyar', 'abone ol haberdar ol', 'kırmızı sayılı çan',
    'indirim olunca haber', 'tıngırdayan', 'mesaj geldi',
  ],
};
