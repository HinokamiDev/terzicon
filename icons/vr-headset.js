import { path, round } from '#draw';

export const about = {
  name: { en: 'VR headset', tr: 'Sanal gerçeklik gözlüğü' },
  topic: 'Home and electronics',
  sectors: ['electronics'],
  words: {
    en: ['virtual reality', 'vr glasses', 'vr goggles', 'metaverse', 'virtual tour'],
    tr: ['sanal gözlük', 'vr gözlük', 'sanal gerçeklik', 'üç boyutlu gözlük'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [
      path(
        [
          [2, 9],
          [22, 9],
          [22, 20.4],
          [15.8, 20.4, 0.8],
          [13.6, 16.8, 0.8],
          [10.4, 16.8, 0.8],
          [8.2, 20.4, 0.8],
          [2, 20.4],
        ],
        p,
      ),
    ],
    lines: [`M4.6 9.4C4.6 5.4 7.6 ${round(2.6 + half)} 12 ${round(2.6 + half)}S19.4 5.4 19.4 9.4`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'vr', 'vr headset', 'ar', 'augmented reality', 'mixed reality', '3d glasses',
    'goggles with a screen', 'screen on your face', 'head mounted display', '360 view', '360 tour',
    'feel like you are there', 'see it before you go', 'walk through the house', 'immersive',
    'immersive experience', 'simulation', 'vr gaming', 'gaming headset', 'virtual world',
    'virtual showroom',
  ],
  tr: [
    'kafaya takılan gözlük', 'yüze takılan ekran', 'içine girip oynanan oyun', 'oyun gözlüğü',
    'arttırılmış gerçeklik', 'artırılmış gerçeklik', 'sanal tur', 'evi sanal gez', '360 derece gez',
    'yerinde gezmiş gibi', 'oradaymış gibi hissetmek', 'mağazayı sanal gez', 'sanal mağaza',
    'sanal dünya', 'vr oyun', 'vr başlık', '3d gözlük', 'simülasyon', 'simülatör', 'gitmeden gör',
    'teknolojik gözlük', 'gözüne ekran takmak', '360 video', 'vr seti', 'sanal deneyim',
  ],
};
