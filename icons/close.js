export const about = {
  name: { en: 'Close', tr: 'Kapat' },
  hint: {
    en: 'A window closes or a choice is cleared.',
    tr: 'Pencere kapanıyor ya da seçim kalkıyor.',
  },
  topic: 'Status and actions',
  sectors: ['core'],
  words: {
    en: ['close menu', 'dismiss', 'cancel', 'clear'],
    tr: ['menüyü kapat', 'çarpı', 'vazgeç', 'iptal', 'temizle', 'x'],
  },
  aliases: { sfSymbols: ['xmark', 'xmark.circle'], lucide: ['circle-x'] },
};

export function draw(p) {
  return {
    lines: [p.roundCaps ? 'M6 6L18 18M18 6L6 18' : 'M5.4 5.4L18.6 18.6M18.6 5.4L5.4 18.6'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'close', 'x', 'cross', 'dismiss', 'cancel', 'close window', 'close menu', 'clear', 'exit popup',
    'remove selection', 'close button', 'never mind', 'times', 'get rid of this', 'no thanks',
    'its in the way', 'make it go away', 'get me out', 'dont show again', 'shut',
    'top right corner cross', 'leave this', 'skip ad', 'diagonal lines', 'hide this message',
  ],
  tr: [
    'kapat', 'çarpı', 'x işareti', 'vazgeç', 'iptal', 'pencereyi kapat', 'menüyü kapat',
    'seçimi temizle', 'kaldır pencereyi', 'bu yazı gitsin', 'reklamı kapat', 'çıkmak istiyorum',
    'boşver', 'kapatma düğmesi', 'çapraz çizgiler', 'kurtul şundan', 'önümü kapatıyor bu',
    'istemiyorum bunu', 'bir daha gösterme', 'bu pencere nasıl gider', 'çarpıya bas', 'yok say',
    'seçtiğimi kaldır', 'sağ üstteki çarpı', 'hayır teşekkürler', 'ekrandan gitsin',
    'yazdığımı temizle', 'çık buradan', 'filtreyi kaldır', 'geç bunu', 'çapraz işaret',
  ],
};
