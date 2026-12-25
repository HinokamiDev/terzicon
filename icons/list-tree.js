import { evenRadius, line, path, rect, textLines } from '#draw';

export const about = {
  name: { en: 'List tree', tr: 'Ağaç liste' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['tree view', 'nested list', 'hierarchy', 'outline'],
    tr: ['ağaç görünümü', 'iç içe liste', 'hiyerarşi', 'dallı liste'],
  },
};

export function draw(p) {
  const node = (x, y) => path(rect(x, y - 2, 4, 4), evenRadius(p, 0.9));
  return {
    lines: textLines(p, [
      [4, 8.2, 22],
      [12, 15.8, 22],
      [20, 15.8, 22],
    ]),
    fineLines: [
      line(
        [
          [4, 4],
          [4, 20],
          [10, 20],
        ],
        evenRadius(p, 1.7),
      ),
      'M4 12H10',
    ],
    solid: [node(2, 4), node(9.6, 12), node(9.6, 20)],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'list tree', 'folder tree', 'file tree', 'expand all', 'parent and child', 'multi level list',
    'sub items', 'site map', 'category tree', 'branches', 'directory structure', 'outline view',
    'list with branches', 'tree structure', 'indented list', 'navigation tree', 'subcategories',
    'which one is under which', 'show subfolders', 'org structure', 'root and leaves',
    'collapsible list', 'chapters and sections', 'menu structure', 'family tree like list',
    'drill down', 'json tree', 'topic outline', 'steps with substeps',
  ],
  tr: [
    'ağaç yapısı', 'klasör ağacı', 'dosya ağacı', 'alt alta dallanan liste', 'üst ve alt öğe',
    'çok kademeli liste', 'alt maddeler', 'site haritası', 'kategori ağacı', 'dizin yapısı',
    'dallanma', 'alt kategoriler', 'içindekiler yapısı', 'kırılımlı liste', 'girintili liste',
    'hepsini genişlet', 'iç içe maddeler', 'soy ağacı gibi liste', 'alt klasörleri göster',
    'hangisi neyin altında', 'şirket şeması', 'organizasyon yapısı', 'dal dal açılan',
    'kök ve yaprak', 'ana başlık alt başlık', 'menü yapısı', 'konu başlıkları', 'katman listesi',
    'json ağacı', 'içe doğru kayan satırlar', 'bölüm ve alt bölümler', 'aç kapa liste',
  ],
};
