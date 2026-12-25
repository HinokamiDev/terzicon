import { path } from '#draw';
import { draw as drawChat } from './chat.js';

export const about = {
  name: { en: 'Message', tr: 'Mesaj' },
  label: { en: 'Messages', tr: 'Mesajlar' },
  hint: { en: 'A single message or comment.', tr: 'Tek bir mesaj ya da yorum.' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['messages', 'chat', 'inbox'],
    tr: ['mesajlar', 'mesajlaşma', 'sohbet', 'satıcı mesajları', 'gelen kutusu'],
  },
  aliases: {
    sfSymbols: ['text.bubble', 'message', 'bubble'],
    lucide: ['message-square', 'message-circle', 'message-square-text'],
  },
};

export function draw(p, behindSign) {
  return {
    body: [
      path(
        [
          [2, 3],
          [22, 3],
          [22, 17.6],
          [11.6, 17.6, 0.3],
          [6.4, 22, 0.35],
          [6.4, 17.6, 0.2],
          [2, 17.6],
        ],
        p,
      ),
    ],
    details: [behindSign ? 'M7 7.6H16.4M7 11.8H10.8' : 'M7 8.3H17M7 12.3H12.6'],
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  single: {
    name: { en: 'Message, single', tr: 'Mesaj, tek' },
    words: { en: ['single bubble'], tr: ['tek balon'] },
    draw,
  },
  double: {
    name: { en: 'Message, double', tr: 'Mesaj, çift' },
    words: { en: ['two bubbles'], tr: ['çift balon'] },
    draw: drawChat,
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'message', 'chat', 'comment', 'speech bubble', 'conversation', 'messages', 'send a message',
    'live chat', 'leave a comment', 'reply', 'chat bubble', 'talk to us', 'text someone',
    'drop us a line', 'say something', 'write back', 'dm', 'direct message', 'have a word',
    'comic talk bubble', 'share your thoughts', 'ask the seller', 'chat with an agent',
    'discussion',
  ],
  tr: [
    'mesaj', 'mesajlar', 'sohbet', 'konuşma balonu', 'yorum', 'mesaj yaz', 'satıcıya sor',
    'mesajlaşma', 'mesajlarım', 'canlı destek', 'yorum yap', 'yazışma', 'baloncuk',
    'birine yazmak istiyorum', 'gelen mesaj', 'sohbet başlat', 'bir şey diyecektim',
    'iki satır yazayım', 'laflama', 'çet', 'bize yazın hemen', 'müşteri temsilcisine yaz',
    'dert anlatmak istiyorum', 'karşılıklı yazışma', 'fikrini söyle', 'ne düşünüyorsun',
    'cevap yaz', 'çizgi roman konuşma kutusu', 'satıcıyla konuş', 'söz baloncuğu', 'görüş bildir',
    'yazılı görüşme',
  ],
};
