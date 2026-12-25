import { circle, evenRadius, path } from '#draw';

export const about = {
  name: { en: 'Compass', tr: 'Pusula' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['explore', 'discover', 'navigation', 'north'],
    tr: ['keşfet', 'yön bul', 'yeni yerler keşfet', 'kuzey'],
  },
};

export function draw(p) {
  return {
    body: [circle(12, 12, 10)],
    dots: [
      path(
        [
          [17, 7],
          [13.8, 13.8],
          [7, 17],
          [10.2, 10.2],
        ],
        evenRadius(p, 0.6),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'where should i go', 'show me something new', 'browse around', 'get inspired',
    'places to visit', 'things to do', 'north south east west', 'i am lost',
    'tool for finding north', 'whats new here', 'look around', 'trending', 'compass',
    'direction finder', 'north', 'navigation', 'explore', 'discover', 'orientation', 'bearings',
    'magnetic needle', 'which way', 'find direction', 'orienteering', 'heading',
  ],
  tr: [
    'nereye gitsem', 'ne var ne yok bakayım', 'yeni bir şeyler bul', 'ilham al', 'gezilecek yerler',
    'bana bir şey öner', 'göz at', 'fikir almak istiyorum', 'kuzey güney doğu batı',
    'yönümü kaybettim', 'kıble', 'ormanda yön bulan alet', 'trendler', 'neler var', 'pusula',
    'yön bulma', 'kuzey', 'yönler', 'kayboldum', 'yön göstergesi', 'kuzeyi göster', 'navigasyon',
    'keşfet', 'keşif', 'oryantiring', 'ibreli yuvarlak', 'hangi yöndeyim', 'rota bul',
    'manyetik ibre',
  ],
};
