import { capInset, round } from '#draw';

export const about = {
  name: { en: 'Hash', tr: 'Diyez' },
  topic: 'Contact',
  sectors: ['core'],
  words: {
    en: ['hashtag', 'number sign', 'pound sign', 'topic'],
    tr: ['konu etiketi', 'numara işareti', 'kare işareti'],
  },
  aliases: { sfSymbols: ['number'] },
};

export function draw(p) {
  return {
    lines: [
      `M9.8 ${round(2 + capInset(p))}L7.2 ${round(22 - capInset(p))}M16.8 ${round(2 + capInset(p))}L14.2 ${round(22 - capInset(p))}`,
      `M${round(3.4 + capInset(p))} 8.4H${round(22 - capInset(p))}M${round(2 + capInset(p))} 15.6H${round(20.6 - capInset(p))}`,
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'hash sign', 'hash symbol', 'tags', 'trending topics', 'channel', 'chat channel', 'topic tag',
    'tic tac toe sign', 'crossed lines', 'number symbol', 'order number', 'ticket number',
    'hash key', 'press pound', 'add a hashtag', 'find posts by topic', 'tagged with', 'our hashtag',
    'sharp sign', 'keyword tag',
  ],
  tr: [
    'kare', 'kareli işaret', 'etiketler', 'gündem etiketi', 'konu başlığı', 'sohbet kanalı',
    'kanal adı', 'telefondaki kare tuşu', 'çapraz çizgiler', 'dört çizgili işaret',
    'ızgara gibi işaret', 'sayı işareti', 'sipariş numarası', 'konuya göre bul',
    'bu konuda ne yazılmış', 'etiketle ara', 'popüler etiketler', 'gönderiye etiket koy',
    'yazıya konu ekle', 'tuş takımındaki kare', 'notadaki diyez', 'kampanya etiketi', 'konu kanalı',
    'etiketimizi kullanın',
  ],
};
