import { capInset, evenRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Flip vertical', tr: 'Dikey çevir' },
  topic: 'Status and actions',
  sectors: ['software'],
  words: {
    en: ['flip upside down', 'mirror top to bottom', 'vertical mirror', 'vertical flip'],
    tr: ['dikey aynalama', 'üstten alta çevir', 'baş aşağı çevir', 'dikine yansıt'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [5, 2],
          [20.4, 8.8, 0.5],
          [5, 8.8],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    solid: [
      path(
        [
          [5, 15.2],
          [20.4, 15.2, 0.5],
          [5, 22],
        ],
        evenRadius(p, 1.2),
      ),
    ],
    lines: (p.simple
      ? [
          [2, 8.6],
          [15.4, 22],
        ]
      : [
          [2, 6],
          [9.4, 14.6],
          [18, 22],
        ]
    ).map(([a, b]) => `M${round(a + capInset(p))} 12H${round(b - capInset(p))}`),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'turn upside down', 'flip top to bottom', 'swap top and bottom', 'water reflection',
    'reflect downwards', 'flip over the horizon', 'mirror vertically', 'image is upside down',
    'flip vertically', 'reflection below', 'two triangles above each other',
    'horizontal dashed line', 'flip layer', 'like a lake reflection', 'photo came out inverted',
    'headstand', 'feet in the air', 'invert the picture vertically', 'ceiling becomes floor',
    'y axis flip', 'puddle reflection', 'turn it topsy turvy', 'scanned it wrong way up',
    'bottom becomes top', 'mirror along horizontal line', 'somersault',
  ],
  tr: [
    'altını üstüne getir', 'yukarıdan aşağıya çevir', 'üstünü altına al', 'suya vuran yansıma',
    'göldeki yansıma gibi', 'resmi baş aşağı çevir', 'alt üst et', 'dikey yansıma',
    'üst üste iki üçgen', 'yatay kesik çizgi', 'aşağıya doğru yansıt', 'görsel ters duruyor',
    'dikey simetri', 'tepetaklak çevir', 'dikey takla', 'ters dönmüş fotoğraf', 'tavan zemin olsun',
    'amuda kalkmış gibi', 'kafası aşağı gelsin', 'yukarı aşağı ayna', 'takla attır',
    'ters yüz et dikine', 'resim tepetaklak çıktı', 'tarayıcı kağıdı ters taramış',
    'su birikintisindeki görüntü', 'aşağı yukarı aynala', 'ayaklar yukarı baş aşağı',
    'y ekseninde çevir', 'alttan yansıması olsun',
  ],
};
