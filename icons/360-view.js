import { line, maxRadius, noRadius, path } from '#draw';

export const about = {
  name: { en: '360 view', tr: '360 derece' },
  label: { en: '360 degree view', tr: '360 derece görünüm' },
  topic: 'Cart and product',
  sectors: ['shopping', 'automotive'],
  words: {
    en: ['360', 'rotate', 'spin', '360 degree view'],
    tr: ['döndür', 'çevir', '3d görünüm'],
  },
  aliases: { sfSymbols: ['rotate.3d'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 2, 0.5],
          [17.6, 5, 0.5],
          [17.6, 11, 0.5],
          [12, 14, 0.5],
          [6.4, 11, 0.5],
          [6.4, 5, 0.5],
        ],
        maxRadius(p, 1.7),
      ),
    ],
    details: p.simple ? null : ['M6.4 5L12 8L17.6 5M12 8V14'],
    lines: [
      'M3.2 11.8C3.2 15.8 7.6 18.2 14 18.2',
      line(
        [
          [11.8, 15.4],
          [14.6, 18.2],
          [11.8, 21],
        ],
        noRadius(p),
      ),
      'M20.8 11.8C20.8 13.6 20 15.2 18.6 16.2',
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  cube: {
    name: { en: '360 view, cube', tr: '360 derece, küp' },
    words: { en: ['rotating cube'], tr: ['dönen küp'] },
    draw,
  },
  text: {
    name: { en: '360 view, text', tr: '360 derece, yazı' },
    words: { en: ['360 text'], tr: ['360 yazısı'] },
    maxWeight: 1.9,
    draw: () => ({
      lines: [
        'M3.2 4.4C7 2.8 7.6 7.9 4.6 8.1C8.1 8.2 7.7 13.4 3 12',
        'M13.4 3.9C11.2 4.4 9.9 6.8 9.9 9.9A2.05 2.5 0 1 0 14 9.9A2.05 2.5 0 0 0 10.1 8.9',
        'M16.8 8.2a2.05 4.2 0 1 0 4.1 0a2.05 4.2 0 1 0 -4.1 0z',
        'M3.6 16C6.6 18.6 13.6 19.2 19 17.6',
        'M15.8 14.8L19.6 17.4L17.2 20.7',
      ],
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    '360 view', 'rotate', 'spin', '3d view', 'panorama view', 'virtual tour', 'all angles',
    'turn around', 'rotate view', '360 degrees', 'interactive view', 'full circle',
    'see the back too', 'walk around view', 'drag to spin', 'look around inside', 'every side',
    'see it from behind', 'explore in 3d', 'all around', 'orbit', 'house tour online', 'whole turn',
  ],
  tr: [
    '360 derece', '360', '360 görünüm', 'döndür', 'etrafında dön', 'her açıdan bak',
    '3 boyutlu görünüm', 'sanal tur', 'çevirerek incele', 'dönen ok', 'tam tur',
    'her yerini görmek istiyorum', 'üç boyutlu', 'aracı döndür', 'arkasını da göreyim',
    'ürünü evir çevir', 'dört bir yandan', 'çepeçevre', 'panoramik', 'içini gezmek istiyorum',
    'yanından nasıl duruyor', 'parmağınla çevir', 'evi internetten gez', 'tam daire', 'fırıl fırıl',
    'tüm cepheler', 'sürükleyip döndür', 'her tarafını incele', 'turlayarak bak',
  ],
};
