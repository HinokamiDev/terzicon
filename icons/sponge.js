import { circle, round } from '#draw';

export const about = {
  name: { en: 'Sponge', tr: 'Sünger' },
  topic: 'Home and electronics',
  sectors: ['home', 'cosmetics'],
  words: {
    en: ['dish sponge', 'bath sponge', 'scrubber'],
    tr: ['bulaşık süngeri', 'banyo süngeri', 'temizlik süngeri'],
  },
};

export function draw(p) {
  return {
    body: [
      'M4.6 8.4H19.4C21 8.4 22 9.4 22 11C22 13 21 13.6 21 15.2C21 16.8 22 17.4 22 19.4C22 21 21 22 19.4 22H4.6C3 22 2 21 2 19.4C2 17.4 3 16.8 3 15.2C3 13.6 2 13 2 11C2 9.4 3 8.4 4.6 8.4z',
    ],
    dots: [
      circle(7.6, 13, 1.5),
      circle(13, 12.8, 1),
      circle(16.8, 15.2, 1.6),
      circle(11.4, 17.2, 1.3),
    ],
    lines: [circle(15.6, 4.4, round(2.6 - p.weight / 2))],
    solid: [circle(10, 5, 1.3)],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sponge', 'scrub', 'absorb', 'porous', 'soak up', 'washing up', 'cleaning supplies',
    'wash the dishes', 'foam', 'bubbles and sponge', 'greasy plates', 'wipe the counter',
    'car wash sponge', 'soapy water', 'soft and squishy', 'body wash sponge', 'makeup sponge',
    'spongebob', 'yellow with holes', 'absorbs water', 'soapy', 'kitchen sink cleaner',
    'wash the car', 'soaks up', 'yellow cleaning block', 'holes that hold water',
  ],
  tr: [
    'sünger', 'ovmak', 'silip temizle', 'lif', 'emici', 'su çeker', 'bulaşık yıkamak',
    'delikli sünger', 'temizlik malzemesi', 'köpürtmek', 'gözenekli', 'köpüklü su',
    'yağlı tabaklar', 'tezgahı silmek', 'araba yıkama süngeri', 'vücut lifi', 'makyaj süngeri',
    'üstü delikli sarı', 'köpüren temizlik malzemesi', 'sünger bob', 'bulaşık yıkayan',
    'banyo lifi', 'suyu emen', 'su çeken', 'mutfak temizliği', 'lavabo kenarındaki',
    'arabayı yıkamak', 'keselemek',
  ],
};
