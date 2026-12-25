import { capInset, evenRadius, ground, line, path } from '#draw';

export const about = {
  name: { en: 'Iron', tr: 'Ütü' },
  topic: 'Home and electronics',
  sectors: ['fashion', 'electronics', 'home'],
  words: {
    en: ['ironing', 'steam iron', 'press', 'wrinkle'],
    tr: ['ütüleme', 'ütü yap', 'buharlı ütü', 'kırışık'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [2, 18.4, 0.4],
          [3.6, 14.4],
          [9.4, 10.4, 1.6],
          [19.2, 10.4],
          [21.4, 18.4],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [
      line(
        [
          [8 + capInset(p), 5.6],
          [17.4, 5.6],
          [18.6, 10.4],
        ],
        evenRadius(p, 1.6),
      ),
      ground(p, 3, 21, 22),
    ],
    details: p.simple ? null : ['M11.6 14.6H15.8'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'clothes iron', 'flat iron for clothes', 'ironing service', 'pressing service', 'ironing board',
    'remove creases', 'creased shirt', 'smooth out wrinkles', 'steamer', 'garment steamer',
    'hot plate with a handle', 'can be ironed', 'do not iron', 'low heat ironing', 'iron setting',
    'my clothes are crumpled', 'dry clean and press', 'laundry pressing', 'de crease',
  ],
  tr: [
    'ütü masası', 'ütülenir', 'buharlı ütüleme', 'kuru ütü', 'kazan ütü', 'ütü hizmeti',
    'kuru temizleme ve ütü', 'sadece ütü', 'kıyafetlerim buruştu', 'gömleğim kırışık',
    'kırışıklık giderme', 'düzleştir', 'sıcak metal tabanlı alet', 'altı sivri saplı alet',
    'kumaşa bastırılan sıcak alet', 'ütülenebilir kumaş', 'ütü ayarı', 'düşük ısıda ütüle',
    'ütü yapılmaz', 'paça düzeltme buharla', 'ütücü', 'ütü parça fiyatı', 'ev aleti ütü',
    'yanık izi riski', 'giysi buharlayıcı',
  ],
};
