import { path, rect } from '#draw';

export const about = {
  name: { en: 'Parking', tr: 'Otopark' },
  topic: 'Stores and places',
  sectors: ['automotive', 'travel'],
  words: {
    en: ['car park', 'parking lot', 'valet', 'park here'],
    tr: ['park yeri', 'araba park', 'vale', 'park alanı'],
  },
  aliases: { sfSymbols: ['parkingsign'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.4, 2.4, 19.2, 19.2), p)],
    details: ['M9.4 17.6V6.8H12.9A3.5 3.5 0 0 1 12.9 13.8H9.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'parking spot', 'parking space', 'letter p', 'p sign', 'free parking', 'garage',
    'parking garage', 'where can i park', 'park my car', 'no parking space', 'guest parking',
    'customer parking', 'airport parking', 'parking fee', 'pay for parking', 'leave my car',
    'multi storey car park', 'parking available', 'valet parking', 'parking sign',
  ],
  tr: [
    'p harfi', 'mavi p tabelası', 'park et', 'arabamı nereye bırakırım',
    'aracımı nereye park edeceğim', 'park edecek yer yok', 'ücretsiz otopark', 'otopark var mı',
    'kapalı otopark', 'katlı otopark', 'açık otopark', 'araç bırakma', 'otopark ücreti', 'garaj',
    'müşteri otoparkı', 'misafir otoparkı', 'park ücreti öde', 'otoparklı otel', 'park tabelası',
    'havalimanı otoparkı', 'vale hizmeti', 'arabayı bırak', 'araç park yeri', 'en yakın otopark',
    'arabayla geleceğim',
  ],
};
