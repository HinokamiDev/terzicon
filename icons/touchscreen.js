import { evenRadius, movePath, path, rect } from '#draw';

export const about = {
  name: { en: 'Touchscreen', tr: 'Dokunmatik ekran' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: { en: ['touch screen', 'infotainment'], tr: ['multimedya ekranı', 'dokun'] },
};

const HAND =
  'M9 14.4V7.6A2.1 2.1 0 0 1 13.2 7.6V11.6L18.2 12.6A2.6 2.6 0 0 1 20.2 15.5L19.4 19.5A3.1 3.1 0 0 1 16.4 22H11.7A4.2 4.2 0 0 1 8.4 20.4L4.2 15.6A1.9 1.9 0 0 1 7 13z';

export function draw(p) {
  return {
    body: [path(rect(2, 2, 20, 14.4), evenRadius(p, 3))],
    solid: [movePath(HAND, 4.4, 5.1, 0.77)],
    gap: [movePath(HAND, 1.86, 1.52, 0.99)],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'touchscreen', 'touch screen', 'infotainment', 'tap', 'touch display', 'multimedia screen',
    'tap the screen', 'touch gesture', 'finger tap', 'centre display', 'media system',
    'tablet display', 'no buttons', 'press with finger', 'big screen in the middle',
    'poke the screen', 'tap here', 'index finger', 'car tablet', 'maps and music screen', 'kiosk',
    'interactive display', 'use your finger', 'finger on glass',
  ],
  tr: [
    'dokunmatik ekran', 'dokunmatik', 'multimedya ekranı', 'dokun', 'parmakla dokun', 'orta ekran',
    'bilgi eğlence sistemi', 'tablet ekran', 'dokunarak kullan', 'ekrana bas', 'araç ekranı',
    'multimedya sistemi', 'parmakla kullanılan ekran', 'tıklama hareketi', 'tuşsuz ekran',
    'elle basılan ekran', 'parmak ucuyla aç', 'araba içi tablet', 'navigasyonu nereden açarım',
    'müzik ve harita ekranı', 'parmağını değdir', 'parmakla seç', 'ortadaki büyük ekran',
    'buraya dokunun', 'düğme yok ekran var', 'parmak basma', 'işaret parmağı',
    'telefonu bağladığım ekran', 'dokununca açılan', 'kiosk ekranı',
  ],
};
