import { capInset, circle, round } from '#draw';

export const about = {
  name: { en: 'Sun', tr: 'Güneş' },
  topic: 'Weather and nature',
  sectors: ['core'],
  words: {
    en: ['light mode', 'day mode', 'sunny'],
    tr: ['açık tema', 'gündüz modu', 'güneşli hava', 'aydınlık'],
  },
  aliases: { sfSymbols: ['sun.max'] },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 4.6)],
    lines: ((k) => [
      `M12 ${k}V4.3M12 19.7V${24 - k}M${k} 12H4.3M19.7 12H${24 - k}`,
      'M5.2 5.2L6.6 6.6M17.4 17.4L18.8 18.8M18.8 5.2L17.4 6.6M6.6 17.4L5.2 18.8',
    ])(round(2 + capInset(p) * 0.8)),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'screen is too dark', 'white background', 'turn off dark mode', 'switch to light',
    'circle with rays', 'hot weather', 'nice day outside', 'sunscreen', 'uv index', 'tanning',
    'brighten screen', 'yellow ball in sky', 'sun', 'sunny', 'light mode', 'brightness', 'daytime',
    'sunshine', 'clear sky', 'light theme', 'summer', 'increase brightness', 'weather',
  ],
  tr: [
    'ekran çok karanlık', 'gözüm yoruldu aydınlat', 'beyaz arka plan', 'açık renkli görünüm',
    'koyu temayı kapat', 'tepedeki sarı yuvarlak', 'etrafı ışınlı daire', 'bugün hava nasıl',
    'yakıcı sıcak', 'bronzlaşmak istiyorum', 'gün ışığı', 'yazlık ürünler', 'güneş kremi',
    'parlak ekran', 'denize girilecek hava', 'güneş', 'güneşli', 'aydınlık mod', 'açık tema',
    'parlaklık', 'hava güneşli', 'gündüz', 'ışık', 'sıcak hava', 'yaz', 'ışınlar',
    'ekranı aydınlat', 'parlaklığı artır', 'güneş ışığı', 'açık hava', 'solar',
  ],
};
