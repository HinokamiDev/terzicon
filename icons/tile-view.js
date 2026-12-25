import { evenRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Tile view', tr: 'Görünüm' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['four squares', 'change view', 'large tiles', 'columns'],
    tr: ['dört kare', 'yan yana kaç ürün', 'büyük kutular', 'liste görünümü'],
  },
  aliases: { sfSymbols: ['square.grid.2x2'], lucide: ['layout-grid'] },
};

/** How many products stand side by side in a list. */
export function draw(p) {
  return {
    solid: [
      [3.4, 3.4],
      [13.2, 3.4],
      [3.4, 13.2],
      [13.2, 13.2],
    ].map(([x, y]) => path(rect(x, y, 7.4, 7.4), evenRadius(p, 0.9))),
  };
}

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  two: {
    name: { en: 'Tile view, two', tr: 'Görünüm, iki' },
    words: { en: ['two columns'], tr: ['ikişer göster', 'iki sütun', 'ikili görünüm'] },
    draw,
  },
  one: {
    name: { en: 'Tile view, one', tr: 'Görünüm, bir' },
    words: { en: ['one column', 'single item'], tr: ['tek tek göster', 'tek sütun'] },
    draw: (p) => ({
      solid: [path(rect(4.4, 4.4, 15.2, 15.2), evenRadius(p, 1.2))],
    }),
  },
  three: {
    name: { en: 'Tile view, three', tr: 'Görünüm, üç' },
    words: { en: ['three columns'], tr: ['üçer göster', 'üç sütun', 'üçlü görünüm'] },
    draw: (p) => ({
      solid: [2, 9.4, 16.8].map((x) => path(rect(x, 9.4, 5.2, 5.2), evenRadius(p, 0.7))),
    }),
  },
  four: {
    name: { en: 'Tile view, four', tr: 'Görünüm, dört' },
    words: { en: ['four columns'], tr: ['dörder göster', 'dört sütun', 'dörtlü görünüm'] },
    draw: (p) => ({
      solid: [2, 7.4, 12.8, 18.2].map((x) => path(rect(x, 10.1, 3.8, 3.8), evenRadius(p, 0.6))),
    }),
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'grid view', 'grid', 'tiles', 'thumbnails', 'card view', 'gallery view', 'two by two', '2x2',
    'layout', 'switch layout', 'show bigger pictures', 'products side by side', 'boxes', 'squares',
    'window panes', 'view options', 'number of columns', 'display as grid', 'list or grid',
    'arrange items', 'blocks',
  ],
  tr: [
    'görünümü değiştir', 'ürünleri büyük göster', 'resimler küçük kalıyor',
    'yan yana ikişer göster', 'ikili görünüm', 'ızgara görünümü', 'ızgara', 'kutucuklar',
    'kutu kutu', 'karo görünümü', 'döşeme görünümü', 'kareler', 'kart görünümü', 'galeri görünümü',
    'sütun sayısı', 'ürün dizilimi', 'liste yerine kutu', 'ürünleri yan yana diz', 'dörtlü kare',
    'iki satır iki sütun', 'pencere gibi dört kutu', 'sayfa düzeni', 'yerleşim', 'bölmeler',
    'modüller', 'uygulama kutuları',
  ],
};
