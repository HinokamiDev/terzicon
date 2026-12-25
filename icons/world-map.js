import { circle, evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'World map', tr: 'Dünya haritası' },
  topic: 'Travel',
  sectors: ['travel', 'logistics', 'education'],
  words: {
    en: ['map of the world', 'continents', 'countries', 'worldwide'],
    tr: ['kıtalar', 'ülkeler', 'dünya geneli', 'atlas'],
  },
};

export function draw(p) {
  return {
    // A flat sheet; the two land masses alone say "world".
    body: [path(rect(2, 3, 20, 18), evenRadius(p, 2.4))],
    dots: [
      'M5.2 7.8C6.8 6.5 9.4 6.3 11 7C11 8.5 9.9 9 9 9.9C9 10.7 9.6 11 10.2 11.2C11.3 11.6 11.6 12.4 11.2 13.5C10.8 15 10.3 16.2 9.5 17.4C8.6 16.2 8.2 14.8 8.4 13.3C8.4 12.2 7.7 11.6 7.1 11C6 10.1 5.4 9.1 5.2 7.8z',
      'M13 8.7C13.4 7 15.8 6.3 18.8 7C19.2 8.5 18.8 10 17.7 11.5C17.2 11.1 16.8 10.7 16.4 10.7C16.8 12.6 16 14.3 14.9 15.8C14 14.7 14 13.4 13.8 12.3C12.7 11.7 12.5 9.8 13 8.7z',
      ...(p.simple ? [] : [circle(17.7, 15.2, 1.1)]),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'world map', 'geography', 'global', 'international', 'earth map', 'select country', 'overseas',
    'where we ship', 'all countries', 'abroad', 'countries we serve', 'choose your region',
    'wall map', 'geography class', 'places i have been', 'international shipping',
    'around the world', 'where i have traveled', 'time zones', 'global offices',
    'big map on the wall', 'flat earth map', 'africa europe asia', 'our global network',
    'export markets', 'travel bucket list', 'seven continents', 'ship to my country', 'mercator',
  ],
  tr: [
    'dünya haritası', 'coğrafya', 'küresel', 'uluslararası', 'yurt dışı', 'tüm ülkeler', 'ülke seç',
    'dünya çapında', 'nerelere hizmet veriyoruz', 'hangi ülkelere gönderiyorsunuz',
    'yurt dışına kargo', 'coğrafya dersi', 'duvar haritası', 'gezdiğim ülkeler',
    'kıtaları gösteren harita', 'bölge seç', 'dünya turu', 'ihracat yaptığımız ülkeler',
    'nereleri gezdim', 'seyahat planı ülkeler', 'duvardaki koca harita', 'afrika avrupa asya',
    'yurt dışı şubelerimiz', 'bayilik ağı', 'global ağ', 'dünya haritalı tablo', 'beş kıta',
    'ülke bayrakları', 'vize istemeyen ülkeler', 'dünya atlası', 'saat dilimleri',
    'küre açılmış hali', 'yayıldığımız coğrafya', 'yurtdışı satış',
  ],
};
