import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Tablet', tr: 'Tablet' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['tablet computer', 'stylus', 'drawing tablet', 'ipad'],
    tr: ['tablet bilgisayar', 'dokunmatik kalem', 'çizim tableti'],
  },
  aliases: { sfSymbols: ['ipad'] },
};

export function draw(p) {
  return {
    body: [path(rect(2, 2, 14.6, 20), evenRadius(p, 2.8))],
    details: ['M7.8 17.9H10.8'],
    solid: [
      path(
        [
          [18.8, 4.4],
          [18.8, 2],
          [22, 2],
          [22, 4.4],
        ],
        evenRadius(p, 0.8),
      ),
      path(
        [
          [18.8, 5.8, 0],
          [22, 5.8, 0],
          [22, 18.4, 0.4],
          [20.4, 22, 0.6],
          [18.8, 18.4, 0.4],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'tablet computer', 'pad', 'slate', 'touchscreen device', 'mobile device', 'portrait tablet',
    'tablet view', 'handheld screen', 'e reader', 'tablets', 'responsive preview',
    'portable screen', 'reading device', 'drawing tablet', 'bigger than a phone',
    'computer without a keyboard', 'watch movies in bed', 'touch computer', 'android tablet',
    'ordering screen at restaurant', 'tablet repair', 'kids tablet', 'take notes with a pen',
    'ten inch screen', 'kiosk', 'draw on a screen',
  ],
  tr: [
    'tablet', 'tablet bilgisayar', 'dokunmatik tablet', 'büyük ekranlı cihaz', 'dik tablet',
    'mobil cihaz', 'tabletten bak', 'tablet uyumlu', 'ekranlı cihaz çizim', 'e okuyucu',
    'taşınabilir ekran', 'tablet modelleri', 'tablet görünümü', 'ekran cihazı', 'e kitap okuyucu',
    'tablet modeli', 'çizim tableti', 'tablette aç', 'tablet kılıfı', 'okuma cihazı',
    'dikdörtgen ekran', 'tablet satışı', 'çocuk tableti', 'telefonun büyüğü',
    'yatakta film izlemelik', 'ders çalışmak için ekran', 'parmakla kullanılan bilgisayar',
    'klavyesiz bilgisayar', 'aypet', 'ekranı çizilmiş tabletin', 'tablet tamiri',
    'okul için tablet', 'garsonun elindeki sipariş ekranı', 'kalemle not alınan ekran',
    'kiosk ekranı', 'on inç ekran', 'tabletin şarjı',
  ],
};
