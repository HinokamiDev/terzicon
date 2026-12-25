import { circle, evenRadius, path, rect, sparkle } from '#draw';

export const about = {
  name: { en: 'Cream', tr: 'Krem' },
  topic: 'Clothing and care',
  sectors: ['cosmetics'],
  words: {
    en: ['face cream', 'moisturiser jar', 'night cream'],
    tr: ['yüz kremi', 'nemlendirici krem', 'krem kavanozu', 'bakım kremi'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [3.8, 14, 0],
          [20.2, 14, 0],
          [20.2, 22],
          [3.8, 22],
        ],
        evenRadius(p, 2.4),
      ),
    ],
    solid: [
      path(rect(2.4, 8.8, 19.2, 4.4), evenRadius(p, 1.2)),
      sparkle(17, 4.6, 2.6),
      sparkle(11, 4, 1.8),
    ],
    dots: p.simple ? null : [circle(12, 17.4, 1.2)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'face moisturiser', 'cosmetic jar', 'skincare', 'day cream', 'round jar with lid',
    'body butter', 'anti wrinkle cream', 'eye cream', 'lotion jar', 'dry skin', 'face mask jar',
    'beauty products', 'cream pot', 'hydrating cream', 'hair mask', 'styling wax',
    'rich moisturizer', 'skin care',
  ],
  tr: [
    'kavanoz krem', 'nemlendirici', 'gece kremi', 'gündüz kremi', 'güneş kremi kavanozu',
    'cilt bakımı', 'yuvarlak kavanoz', 'kapaklı alçak kap', 'kozmetik kavanozu', 'cildim kurudu',
    'yüze sürülen', 'kırışıklık kremi', 'balm', 'göz çevresi kremi', 'vücut yağı kremi',
    'vücut losyonu kavanozu', 'maske kavanozu', 'cilt bakım ürünleri', 'yağlı krem',
    'yumuşatıcı bakım', 'anti aging krem', 'saç maskesi', 'wax kavanozu', 'bakım ürünü', 'kremler',
    'pomat',
  ],
};
