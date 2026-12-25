import { circle, line, noRadius } from '#draw';

export const about = {
  name: { en: 'Bluetooth connected', tr: 'Bluetooth bağlandı' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['paired', 'device connected', 'wireless link', 'pairing complete'],
    tr: ['eşleştirildi', 'cihaz bağlı', 'kablosuz bağlı', 'eşleşme tamam'],
  },
};

export function draw(p) {
  return {
    lines: [
      line(
        [
          [6.6, 7],
          [17.4, 16.6],
          [12.2, 21.4],
          [12.2, 2.6],
          [17.4, 7.4],
          [6.6, 17],
        ],
        noRadius(p),
      ),
    ],
    solid: [circle(3.9, 12, 1.6), circle(20.1, 12, 1.6)],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bluetooth connected', 'wireless connection', 'headphones connected', 'connected device',
    'linked', 'speaker connected', 'connected to car', 'successfully paired',
    'bluetooth with two dots', 'active connection', 'watch is connected', 'keyboard connected',
    'connection established', 'disconnect device', 'airpods connected', 'phone linked to car',
    'headset paired', 'hands free active', 'mouse is connected', 'bt connected',
    'my earbuds are connected', 'playing on the speaker now', 'paired devices', 'controller paired',
    'bluetooth is working', 'car kit linked',
  ],
  tr: [
    'bluetooth bağlı', 'bluetooth bağlandı', 'cihaz eşleşti', 'kulaklık bağlandı',
    'eşleştirme tamam', 'telefona bağlandı', 'araca bağlandı', 'bağlı cihaz', 'hoparlör bağlandı',
    'kulaklığım bağlı mı', 'yanında noktalar olan bluetooth', 'bağlantı kuruldu',
    'saat telefona bağlı', 'başarıyla eşleşti', 'cihazın bağlantısını kes',
    'kulaklık tamam çalıyor', 'blutut bağlandı', 'bluetoothla bağlı', 'telefonum arabada çalıyor',
    'kablosuz kulaklık bağlantısı', 'araç kitine bağlandı', 'klavye bağlandı',
    'hoparlörden çalıyor artık', 'eşleşen cihazlar', 'blutut açık ve bağlı',
    'bağlantı aktif bluetooth', 'telefon arabayı tanıdı', 'kablosuz fare bağlandı',
    'airpods bağlandı',
  ],
};
