import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Keyboard', tr: 'Klavye' },
  topic: 'Home and electronics',
  sectors: ['electronics', 'software'],
  words: { en: ['keys', 'type', 'shortcuts'], tr: ['tuş takımı', 'yazı yaz', 'kısayol tuşları'] },
  aliases: { sfSymbols: ['keyboard'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 5, 20, 14), p)],
    details: [p.simple ? 'M8.2 15.2H15.8' : 'M8.8 15.7H15.2'],
    dots: p.simple
      ? [6.2, 10, 14, 17.8].map((x) => circle(x, 10, 1.2))
      : [
          ...[5.8, 8.9, 12, 15.1, 18.2].map((x) => circle(x, 8.9, 0.95)),
          ...[7.3, 10.4, 13.6, 16.7].map((x) => circle(x, 12.2, 0.95)),
        ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'type it in', 'enter manually', 'board with letters', 'qwerty', 'mechanical keyboard',
    'gaming keyboard', 'on screen keyboard', 'letters and numbers keys', 'cant type',
    'key bindings', 'manual entry', 'keyboard', 'keypad', 'typing', 'text input', 'keys',
    'keyboard shortcuts', 'hotkeys', 'computer accessory', 'hardware', 'type', 'peripheral',
    'wireless keyboard',
  ],
  tr: [
    'elle gireyim', 'adresi elle yaz', 'harf harf yaz', 'yazamıyorum', 'türkçe karakter',
    'harflerin olduğu tahta', 'q klavye', 'f klavye', 'bilgisayar tuşları', 'mekanik klavye',
    'oyuncu klavyesi', 'klavye bozuldu', 'ekran klavyesi', 'kısa yollar', 'manuel giriş', 'klavye',
    'tuş takımı', 'bilgisayar klavyesi', 'tuşlar', 'yazı yazmak', 'metin girişi',
    'klavye kısayolları', 'donanım', 'daktilo', 'tuşlu dikdörtgen', 'klavyeyi aç',
    'bilgisayar aksesuarı', 'kablosuz klavye', 'yazılım kısayolu',
  ],
};
