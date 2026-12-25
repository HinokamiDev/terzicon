import { capInset, evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Layers', tr: 'Katmanlar' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['stack', 'levels', 'overlay'],
    tr: ['üst üste', 'katman ekle', 'yığın', 'seviyeler'],
  },
  aliases: { sfSymbols: ['square.3.layers.3d'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 2, 0.8],
          [22, 7.8, 0.5],
          [12, 13.6, 0.8],
          [2, 7.8, 0.5],
        ],
        evenRadius(p, 1.6),
      ),
    ],
    lines: [
      [12.4, 16.6],
      [16.6, 20.8],
    ].map(([a, b]) =>
      line(
        [
          [2.6 + capInset(p) * 0.6, a],
          [12, b + 1],
          [21.4 - capInset(p) * 0.6, a],
        ],
        evenRadius(p, 1),
      ),
    ),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'layer', 'layered', 'stacked sheets', 'stacked squares', 'tiers', 'map layers', 'map view',
    'map type', 'satellite view', 'bring to front', 'send to back', 'on top of each other',
    'add layer', 'background layer', 'tech stack', 'multi layer', 'sheets', 'coating', 'depth',
    'change map style',
  ],
  tr: [
    'tabaka', 'kat kat', 'üst üste kareler', 'üst üste kâğıtlar', 'istif', 'seviye',
    'harita katmanları', 'harita görünümü', 'uydu görünümü', 'öne getir', 'arkaya gönder',
    'altına koy', 'üstüne koy', 'tasarım katmanı', 'kaç kat', 'çok katlı', 'tabakalı yapı',
    'paket seviyeleri', 'harita türünü değiştir', 'trafiği haritada göster', 'birkaç şey üst üste',
    'altyapı katmanı', 'kumaş katmanları', 'arka plan katmanı', 'yorgan gibi kat kat',
  ],
};
