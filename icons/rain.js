import { cloud } from '#draw';

export const about = {
  name: { en: 'Rain', tr: 'Yağmur' },
  topic: 'Weather and nature',
  sectors: ['travel'],
  words: { en: ['rainy', 'shower', 'wet weather'], tr: ['yağmurlu hava', 'sağanak', 'yağışlı'] },
  aliases: { sfSymbols: ['cloud.rain'] },
};

export function draw() {
  return {
    body: [cloud(12, 8.6, 0.8)],
    lines: ['M8 17.6L6.8 20.8M12.6 17.6L11.4 20.8M17.2 17.6L16 20.8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'do i need an umbrella', 'got soaked', 'water from the sky', 'drops under a cloud', 'pouring',
    'wet day', 'waterproof', 'rainproof', 'rain boots weather', 'flood warning', 'rainfall',
    'is it wet outside', 'rain', 'rainy', 'rain cloud', 'showers', 'drizzle', 'precipitation',
    'rain forecast', 'chance of rain', 'wet weather', 'downpour', 'will it rain', 'raining',
  ],
  tr: [
    'dışarısı ıslak mı', 'ıslandım', 'şemsiye alayım mı', 'bardaktan boşanırcasına', 'rahmet',
    'ahmak ıslatan', 'buluttan düşen damlalar', 'gökten su düşüyor', 'su geçirmez',
    'yağmurluk lazım', 'yağmurlu günler için', 'bot giyilecek hava', 'sel uyarısı',
    'konser yağmurda iptal mi', 'yağmur', 'yağmurlu', 'yağmur bulutu', 'yağış', 'sağanak',
    'çiseleme', 'hava yağmurlu', 'yağmur yağacak mı', 'yağış ihtimali', 'damlalı bulut',
    'kapalı ve yağışlı', 'şemsiye gerekir mi', 'hava durumu yağmur', 'ıslak zemin', 'bahar yağmuru',
  ],
};
