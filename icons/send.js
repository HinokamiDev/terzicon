import { path } from '#draw';

export const about = {
  name: { en: 'Send', tr: 'Gönder' },
  hint: { en: 'A form or message is sent.', tr: 'Form ya da mesaj yollanıyor.' },
  topic: 'Contact',
  sectors: ['core'],
  words: { en: ['submit', 'paper plane'], tr: ['mesajı gönder', 'yolla'] },
  aliases: { sfSymbols: ['paperplane'], lucide: ['send-horizontal'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [21.8, 2.2, 0.5],
          [15.4, 21.8, 0.5],
          [10.8, 13.2, 0.3],
          [2.2, 8.6, 0.5],
        ],
        p,
      ),
    ],
    details: ['M10.8 13.2L21.8 2.2'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'send', 'submit', 'paper plane', 'send message', 'send form', 'deliver message',
    'dispatch message', 'send button', 'paper airplane', 'post message', 'send email',
    'submit request', 'transmit', 'fire it off', 'write to us', 'get this to them',
    'done typing now what', 'folded paper plane', 'origami plane', 'drop us a line', 'mail it',
    'send my request', 'hit send', 'deliver my note', 'send feedback',
  ],
  tr: [
    'gönder', 'yolla', 'mesajı gönder', 'kağıt uçak', 'formu gönder', 'ilet', 'mesaj at',
    'yazdığımı yolla', 'başvuruyu gönder', 'gönder düğmesi', 'uçak şeklinde',
    'mesaj yollamak istiyorum', 'postala', 'talebi ilet', 'yazdım şimdi ne yapacağım',
    'mesajım gitsin', 'talebimi alın', 'bize yazın', 'formu tamamla ve yolla', 'kağıttan uçak',
    'origami uçak', 'ulaştır', 'sevk et mesajı', 'uçur gitsin', 'mektup yolla', 'yorumumu yolla',
    'teklif iste gönder', 'size dönelim', 'yanıtla ve yolla', 'fikrini bize yaz',
  ],
};
