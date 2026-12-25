import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Crown', tr: 'Taç' },
  label: { en: 'Premium', tr: 'Premium' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: { en: ['premium', 'vip', 'premium membership'], tr: ['ayrıcalıklı üyelik'] },
  aliases: { sfSymbols: ['crown'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2.2, 6.6, 0.5],
          [7.6, 10.6, 0.4],
          [12, 3.4, 0.5],
          [16.4, 10.6, 0.4],
          [21.8, 6.6, 0.5],
          [19.8, 20],
          [4.2, 20],
        ],
        maxRadius(p, 1.8),
      ),
    ],
    details: p.simple ? null : ['M4 15.8H20'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'crown', 'premium membership', 'king', 'queen', 'royal', 'royalty', 'pro plan', 'gold member',
    'exclusive', 'elite', 'upgrade to premium', 'go premium', 'remove ads', 'top tier',
    'upgrade my plan', 'princess hat', 'gold on your head', 'tiara', 'luxury', 'special customer',
    'monarch', 'number one',
  ],
  tr: [
    'taç', 'premium', 'vip', 'ayrıcalıklı üyelik', 'altın üyelik', 'kral tacı', 'kraliçe', 'kral',
    'kraliyet', 'özel üye', 'ücretli paket', 'en iyi üyelik', 'ayrıcalık', 'taç şekli', 'pro paket',
    'en üst seviye', 'reklamsız kullanmak istiyorum', 'üyeliğimi yükselt', 'padişah', 'sultan',
    'başa takılan altın', 'prenses', 'hükümdar', 'ayrıcalıklı müşteri', 'seçkin üye',
    'ücretliye geç', 'lüks', 'en iyisi bu', 'kazanan birinci', 'şah', 'gelin tacı',
  ],
};
