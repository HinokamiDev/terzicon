import { evenRadius, line, noRadius, path } from '#draw';

export const about = {
  name: { en: 'Inbox', tr: 'Gelen kutusu' },
  topic: 'Contact',
  sectors: ['software'],
  words: {
    en: ['incoming mail', 'tray', 'requests'],
    tr: ['gelen mesajlar', 'evrak kutusu', 'gelen işler', 'talepler'],
  },
  aliases: { sfSymbols: ['tray'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5.4, 3],
          [18.6, 3],
          [22, 13, 0.6],
          [22, 21],
          [2, 21],
          [2, 13, 0.6],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: [
      line(
        [
          [2, 13.4],
          [7.8, 13.4],
          [9.6, 16.6],
          [14.4, 16.6],
          [16.2, 13.4],
          [22, 13.4],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'inbox', 'inbox tray', 'incoming', 'received', 'incoming mail', 'mail tray', 'unread',
    'new messages', 'receive', 'in tray', 'messages received', 'incoming requests', 'letter tray',
    'check my mail', 'anything for me', 'inbox zero', 'my inbox is full', 'paper tray on a desk',
    'arrow going into a tray', 'message center', 'new submissions', 'dms', 'received items',
    'incoming orders', 'triage',
  ],
  tr: [
    'gelen kutusu', 'gelenler', 'gelen mesajlar', 'gelen postalar', 'evrak tepsisi',
    'aşağı oklu kutu', 'gelen evrak', 'okunmamış mesajlar', 'mektup geldi', 'alınanlar',
    'posta kutusu', 'yeni iletiler', 'bana gelenler', 'gelen talepler', 'tepsi',
    'cevap bekleyen yazılar', 'bana ne gelmiş', 'kutum doldu', 'postama bak', 'evrak gözü',
    'masadaki evrak sepeti', 'sekreterin masasındaki tepsi', 'içine ok giren tepsi',
    'gelen başvurular', 'gelen siparişler', 'iletileri kontrol et', 'dm kutusu', 'kutuyu sıfırla',
    'aşağı inen oklu tepsi', 'havale edilen evrak', 'mesaj merkezi',
  ],
};
