import { line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Move', tr: 'Taşı' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['drag', 'four arrows', 'reposition', 'pan'],
    tr: ['sürükle', 'dört yöne ok', 'yerini değiştir', 'konumlandır'],
  },
  aliases: { sfSymbols: ['arrow.up.and.down.and.arrow.left.and.right'] },
};

export function draw(p) {
  const a = round(2 + tipInset(p));
  const b = round(22 - tipInset(p));
  return {
    lines: [
      `M12 ${round(a + 0.4)}V${round(b - 0.4)}M${round(a + 0.4)} 12H${round(b - 0.4)}`,
      line(
        [
          [9.2, a + 2.8],
          [12, a],
          [14.8, a + 2.8],
        ],
        noRadius(p),
      ),
      line(
        [
          [9.2, b - 2.8],
          [12, b],
          [14.8, b - 2.8],
        ],
        noRadius(p),
      ),
      line(
        [
          [a + 2.8, 9.2],
          [a, 12],
          [a + 2.8, 14.8],
        ],
        noRadius(p),
      ),
      line(
        [
          [b - 2.8, 9.2],
          [b, 12],
          [b - 2.8, 14.8],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { accent: 'lines 2 3 4 5', maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'drag and drop', 'move tool', 'move object', 'arrows in four directions', 'cross of arrows',
    'up down left right', 'drag to move', 'change position', 'put it anywhere', 'pan around',
    'move around', 'grab and pull', 'relocate item', 'rearrange by dragging', 'move handle',
    'free move', 'nudge', 'shift position', 'all directions', 'drag me',
  ],
  tr: [
    'taşıma', 'sürükle bırak', 'sürükleyip taşı', 'dört ok', 'dört yönlü ok', 'artı şeklinde oklar',
    'yukarı aşağı sağ sol', 'her yöne hareket', 'başka yere al', 'yerinden oynat',
    'istediğin yere koy', 'konumunu değiştir', 'kaydırarak gez', 'ekranı kaydır', 'nesneyi taşı',
    'haritada gez', 'tutup çek', 'yerini ayarla', 'kutuyu sürükle', 'dört tarafa ok',
    'taşıma aracı', 'serbest hareket', 'ortalayıp yerleştir', 'parmakla çekip götür',
    'oynat yerini', 'elle konumlandır',
  ],
};
