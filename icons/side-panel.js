import { line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Side panel', tr: 'Yan panel' },
  label: { en: 'Open side panel', tr: 'Yan paneli aç' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['sidebar', 'drawer', 'open side panel'],
    tr: ['yan menü', 'kenar çubuğu', 'paneli aç'],
  },
  aliases: { sfSymbols: ['sidebar.right'], lucide: ['panel-right'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.6, 3, 18.8, 18), p)],
    details: [
      'M8.8 2V22',
      line(
        [
          [13, 8.8],
          [16.2, 12],
          [13, 15.2],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sidebar', 'side panel', 'drawer', 'side menu', 'toggle sidebar', 'side column', 'open panel',
    'collapse sidebar', 'left panel', 'side pane', 'split view', 'navigation rail',
    'hide the left bit', 'more room on screen', 'strip on the side', 'slides in from edge',
    'rectangle with a column', 'show the side list', 'left hand column', 'off canvas',
    'folders on the side', 'dock', 'open the side bit', 'layout with column',
  ],
  tr: [
    'yan panel', 'yan menü', 'kenar çubuğu', 'paneli aç', 'paneli kapat', 'yan sütun',
    'yandan açılan menü', 'bölünmüş pencere', 'çekmece menü', 'yan bölme', 'kenar paneli',
    'soldaki sütun', 'paneli gizle', 'ikiye bölünmüş dikdörtgen', 'ekranda yer aç',
    'yandaki liste kaybolsun', 'sol tarafı kapat', 'sayfa daralıyor yandan', 'yandaki kısım',
    'solda dar şerit', 'kenardan çıkan pencere', 'içeriği genişlet yanı kapat',
    'ince sütunlu ekran', 'yandaki menüyü gizle', 'klasörlerin olduğu taraf', 'kenar menüsü',
    'çalışma alanı düzeni', 'dikey bölünmüş kutu', 'yan tarafı göster', 'sürgülü bölüm',
  ],
};
