import { circle, edge, path } from '#draw';

export const about = {
  name: { en: 'My location', tr: 'Konumum' },
  label: { en: 'Use my location', tr: 'Konumumu kullan' },
  hint: { en: 'Where the person is right now.', tr: 'Kişinin şu an bulunduğu yer.' },
  topic: 'Stores and places',
  sectors: ['core'],
  words: {
    en: ['navigation', 'current location', 'nearby', 'use my location'],
    tr: ['mevcut konumumu kullan', 'yakınımdaki'],
  },
  aliases: { sfSymbols: ['location'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [21.6, 2.4, 0.5],
          [14.6, 21.6, 0.5],
          [11, 13, 0.3],
          [2.4, 9.4, 0.5],
        ],
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  arrow: {
    name: { en: 'My location, arrow', tr: 'Konumum, ok' },
    words: { en: ['location arrow'], tr: ['yön oku'] },
    draw,
  },
  crosshair: {
    name: { en: 'My location, crosshair', tr: 'Konumum, nişangâh' },
    words: { en: ['locate me'], tr: ['nişangah', 'hedef', 'crosshair'] },
    maxWeight: 2.1,
    draw: (p) => {
      const a = edge(p);
      const b = 24 - a;
      return {
        body: [circle(12, 12, 7)],
        dots: [circle(12, 12, 2.3)],
        lines: [`M12 ${a}V5.4M12 18.6V${b}M${a} 12H5.4M18.6 12H${b}`],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'navigation', 'gps navigation',
    'my location', 'current location', 'locate me', 'nearby', 'crosshair', 'near me', 'where am i',
    'use my location', 'target', 'find me', 'geolocation', 'what is around me',
    'find closest to me', 'detect my position', 'center map on me', 'allow location', 'im here',
    'live location', 'my coordinates', 'around here', 'use where i am', 'my position',
    'dot inside circle',
  ],
  tr: [
    'konumum', 'mevcut konum', 'neredeyim', 'yakınımdaki', 'gps', 'konumumu kullan',
    'bulunduğum yer', 'konumumu bul', 'hedef işareti', 'yakınımda ara', 'şu an buradayım',
    'anlık konum', 'nişangah', 'bana en yakın', 'haritada ben neredeyim', 'bana yakın yerler',
    'etrafımda ne var', 'yerimi otomatik bul', 'konum izni ver', 'ortası noktalı daire',
    'çevremdekiler', 'beni bul', 'olduğum yeri göster', 'buradan başlat', 'canlı konum',
    'kendi yerime dön', 'bulunduğum şehir', 'koordinatlarım', 'mevkim', 'haritayı bana ortala',
  ],
};
