import { evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Memory card', tr: 'Hafıza kartı' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['sd card', 'storage', 'micro sd'],
    tr: ['sd kart', 'bellek kartı', 'depolama alanı', 'kamera kartı'],
  },
  aliases: { sfSymbols: ['sdcard'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14.4, 2],
          [20, 7.6],
          [20, 22],
          [4, 22],
        ],
        evenRadius(p, 2),
      ),
    ],
    details: p.simple
      ? ['M8.4 6V9.4M12.4 6V9.4']
      : ['M8 5.8V9.4M11.4 5.8V9.4M14.8 7.8V10.6', 'M8 17.6H16'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'memory', 'flash card', 'microsd', 'card for camera', 'card slot', 'card reader',
    'expandable storage', 'extra space', 'out of space', 'how many gb', 'gigabytes',
    'storage capacity', 'removable storage', 'save photos', 'transfer photos', 'memory stick card',
    'small card with cut corner', 'phone memory', 'add memory', 'sdxc', 'recording card',
  ],
  tr: [
    'sd', 'mikro sd', 'küçük kart takılan', 'kameraya takılan kart', 'telefona takılan hafıza',
    'köşesi kesik kart', 'fotoğraflar nereye kaydediliyor', 'hafızam doldu',
    'yer kalmadı telefonda', 'hafızayı artır', 'depolama genişletme', 'ek hafıza',
    'genişletilebilir hafıza', 'kaç gb', 'gigabayt', 'kart girişi', 'kart okuyucu', 'kart yuvası',
    'harici bellek', 'bellek', 'kayıt kartı', 'hafıza kapasitesi', 'veri saklama',
    'fotoğrafları karta aktar', 'dron kartı', 'oyun konsolu kartı',
  ],
};
