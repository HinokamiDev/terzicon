export const about = {
  name: { en: 'Touch', tr: 'Dokun' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['tap gesture', 'press', 'finger tap', 'click here'],
    tr: ['parmakla bas', 'tıklama', 'buraya bas', 'el işareti'],
  },
  aliases: { sfSymbols: ['hand.tap'], lucide: ['pointer', 'hand-finger'] },
};

export function draw() {
  return {
    body: [
      'M9 14.4V7.6A2.1 2.1 0 0 1 13.2 7.6V11.6L18.2 12.6A2.6 2.6 0 0 1 20.2 15.5L19.4 19.5A3.1 3.1 0 0 1 16.4 22H11.7A4.2 4.2 0 0 1 8.4 20.4L4.2 15.6A1.9 1.9 0 0 1 7 13z',
    ],
    lines: ['M7 9.9A4.6 4.6 0 1 1 15.2 9.9'],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tap', 'tap here', 'touch screen', 'finger', 'index finger pressing', 'pointing hand',
    'tap to start', 'press and hold', 'double tap', 'gesture', 'touch to select',
    'finger on screen', 'push button with finger', 'tap to order', 'hand tapping', 'touch control',
    'interact', 'poke', 'touch input',
  ],
  tr: [
    'dokunma', 'dokunmatik', 'parmak', 'parmağınla dokun', 'ekrana dokun', 'ekrana bas',
    'işaret parmağı', 'basan parmak', 'dokunarak seç', 'tıklayın', 'hemen dokun',
    'başlamak için dokunun', 'buraya parmağını koy', 'basılı tut', 'iki kere dokun',
    'dokunma hareketi', 'elle seçim', 'parmak hareketi', 'parmakla gösteren el', 'dokunmatik ekran',
    'düğmeye basmak', 'sipariş için dokunun', 'kiosk ekranı dokun', 'dokunsal geri bildirim',
    'nasıl kullanılır dokun', 'şuraya bas',
  ],
};
