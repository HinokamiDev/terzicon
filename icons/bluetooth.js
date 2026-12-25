import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Bluetooth', tr: 'Bluetooth' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['pair device', 'wireless pairing'],
    tr: ['eşleştir', 'kablosuz bağlan', 'cihaz eşle'],
  },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6.4, 7],
          [17.2, 16.6],
          [12, 21.4],
          [12, 2.6],
          [17.2, 7.4],
          [6.4, 17],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'headphones wont connect', 'connect phone to car', 'connect my watch', 'pointy b shape',
    'search for devices', 'device not found', 'wireless headphones', 'link two devices',
    'short range wireless', 'connect without cable', 'connect keyboard', 'pair my earbuds',
    'pairing', 'pair device', 'wireless connection', 'wireless', 'bt', 'connect headphones',
    'nearby devices', 'connect speaker', 'hands free', 'sync', 'device connection', 'bluetooth on',
  ],
  tr: [
    'kulaklığım bağlanmıyor', 'telefonu arabaya nasıl bağlarım', 'kablosuz kulaklığı bağla',
    'b harfi gibi işaret', 'kelebek gibi b', 'iki cihazı birbirine bağla', 'cihaz bulunamadı',
    'cihaz ara', 'saatimi telefona bağla', 'kablosuz fare bağla', 'kablosuz dosya gönder',
    'yakından bağlantı', 'kablosuz eşleme', 'bluetooth', 'kablosuz bağlantı', 'cihaz eşleştir',
    'eşleştirme', 'mavi diş', 'kablosuz kulaklık bağla', 'telefona bağlan', 'cihaz bağla',
    'bağlantı ayarı', 'yakındaki cihazlar', 'kablosuz', 'bluetooth aç', 'hoparlör bağla',
    'eşleştir', 'arabaya bağlan',
  ],
};
