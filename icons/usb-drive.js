import { evenRadius, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'USB drive', tr: 'USB bellek' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['flash drive', 'memory stick', 'usb stick'],
    tr: ['flaş bellek', 'taşınabilir bellek', 'usb'],
  },
  aliases: { sfSymbols: ['externaldrive'] },
};

export function draw(p) {
  return {
    body: [
      path(rect(5.4, 8.6, 13.2, 13.4), evenRadius(p, 2.4)),
      path(
        [
          [7.6, 2],
          [16.4, 2],
          [16.4, 8.6, 0],
          [7.6, 8.6, 0],
        ],
        evenRadius(p, 0.8),
      ),
    ],
    dots: p.simple
      ? null
      : [path(rect(9.6, 4.4, 1.7, 1.9), noRadius(p)), path(rect(12.7, 4.4, 1.7, 1.9), noRadius(p))],
    details: ['M12 13V17.6'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'usb port', 'usb cable', 'flash drive', 'thumb drive', 'connector', 'plug in',
    'wired connection', 'usb device', 'trident symbol', 'memory stick', 'data cable', 'pen drive',
    'usb key', 'pendrive', 'eject drive safely', 'computer doesnt see my usb',
    'copy files to a stick', 'keychain storage', 'put it on a stick', 'little plug in storage',
    'format usb', 'usb slot',
  ],
  tr: [
    'usb', 'usb girişi', 'usb kablosu', 'usb bellek', 'flaş bellek', 'üç uçlu çatal işareti',
    'bağlantı noktası', 'port', 'kablo ile bağla', 'şarj kablosu girişi', 'taşınabilir bellek',
    'usb aygıtı', 'bilgisayara bağla', 'veri aktarımı kablosu', 'fleş', 'flash disk', 'flaş disk',
    'usb çubuk', 'parmak bellek', 'cebimde taşıdığım dosyalar', 'usb takılı ama görünmüyor',
    'usbyi güvenle çıkar', 'dosyaları flaşa at', 'kırtasiyeye çıktı götürmek',
    'sunumu usbye kopyala', 'usb yuvası', 'type c girişi', 'anahtarlık gibi bellek',
    'usb bellek formatla',
  ],
};
