import { evenRadius, path, rect, rotatePath, rotatePoints } from '#draw';

export const about = {
  name: { en: 'Satellite', tr: 'Uydu' },
  topic: 'School and science',
  sectors: ['education', 'electronics'],
  words: {
    en: ['spacecraft', 'communication satellite', 'satellite signal'],
    tr: ['yapay uydu', 'haberleşme uydusu', 'uydu yayını'],
  },
};

// Drawn level, then turned by 45 degrees: the panels lie on the diagonal, the signal goes down.
export function draw(p) {
  const box = (x, y, width, height, corner) =>
    path(rotatePoints(rect(x, y, width, height, corner), 45), evenRadius(p, 1));
  const panels = p.simple
    ? [[1.4, 4.6]]
    : [
        [1.4, 2.2],
        [4.5, 2.2],
      ];
  const signal = p.simple
    ? ['M7.6 20A6.4 6.4 0 0 0 16.4 20']
    : ['M9.4 17.8A3.8 3.8 0 0 0 14.6 17.8', 'M7.4 20.4A6.6 6.6 0 0 0 16.6 20.4'];
  const center = box(8.6, 8.4, 6.8, 7.2);
  return {
    body: p.simple ? null : [center],
    solid: panels
      .flatMap(([x, width]) => [
        box(x, 8.4, width, 7.2, 0.3),
        box(24 - x - width, 8.4, width, 7.2, 0.3),
      ])
      .concat(p.simple ? [center] : []),
    lines: ['M6 12L9 12M15 12L18 12', ...signal].map((data) => rotatePath(data, 45)),
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'satellite', 'satellite signal', 'communication satellite', 'satellite view', 'spacecraft',
    'remote sensing', 'sputnik', 'satellite tv', 'satellite internet', 'gps satellite',
    'space station', 'solar panels in space', 'signal from space', 'satellite phone',
    'view from above', 'watching from space', 'no tv signal', 'machine circling the earth',
    'box with two wings', 'see my house from above', 'internet in the countryside', 'starlink',
    'sat', 'satellite map', 'launched into space', 'weather satellite', 'rural broadband',
    'orbiter',
  ],
  tr: [
    'uydu', 'yapay uydu', 'uzay aracı', 'uydu yayını', 'uydu bağlantısı', 'uydu görüntüsü',
    'uydudan izleme', 'gps uydusu', 'haberleşme uydusu', 'uzay teknolojisi', 'uydu alıcısı',
    'uydu interneti', 'uzaydan sinyal', 'uzay istasyonu', 'uydu haritası', 'gökyüzünde dönen',
    'uzaya fırlatılan', 'yukarıdan görünüm', 'uydu telefonu', 'televizyon çekmiyor',
    'gökte dönen makine', 'iki yanında kanadı olan', 'dünyanın etrafında dönen alet', 'peyk',
    'uydudan bak', 'evimi yukarıdan göreyim', 'kırsalda internet', 'satelit', 'uydu kanalları',
    'frekans ayarı', 'fırlatma', 'hava tahmini nereden geliyor', 'haritada uydu görünümü',
  ],
};
