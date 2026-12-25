import { circle, round } from '#draw';

export const about = {
  name: { en: 'Grid', tr: 'Izgara' },
  hint: { en: 'The list is shown as tiles.', tr: 'Liste kutu kutu görünüyor.' },
  topic: 'Search and navigation',
  sectors: ['core'],
  words: {
    en: ['grid view', 'thumbnails'],
    tr: ['küçük görseller', 'ızgara görünümü', 'kutucuklar'],
  },
  aliases: { sfSymbols: ['square.grid.3x3', 'circle.grid.3x3'] },
};

export function draw(p) {
  return {
    solid: [4.2, 12, 19.8].flatMap((y) =>
      [4.2, 12, 19.8].map((x) =>
        p.roundCaps || p.roundDots
          ? circle(x, y, 2.1)
          : `M${round(x - 1.9)} ${round(y - 1.9)}h3.8v3.8h-3.8z`,
      ),
    ),
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'grid', 'grid view', 'thumbnails', 'tiles', 'tile view', 'gallery view', 'card view', 'squares',
    'layout grid', 'change view', 'four squares', 'thumbnail view', 'see them all at once',
    'show pictures not list', 'rows and columns', 'more products per page', 'window pane',
    'checkerboard layout', 'app launcher', 'little boxes', 'photo wall', 'two by two', 'matrix',
    'switch to pictures',
  ],
  tr: [
    'ızgara', 'ızgara görünümü', 'kutu kutu', 'küçük görseller', 'kutucuklar', 'döşeme görünümü',
    'yan yana göster', 'dört kare', 'kart görünümü', 'resimli liste', 'galeri görünümü',
    'görünümü değiştir', 'sütunlu görünüm', 'mozaik', 'küçük resimler', 'hepsini bir arada göreyim',
    'fotoğraflı göster', 'sıra sıra değil yan yana', 'liste yerine resim', 'dama tahtası',
    'petek gibi diz', 'ikişer ikişer göster', 'karelere böl', 'çoklu görsel düzeni',
    'daha çok ürün sığsın', 'vitrin düzeni', 'dört küçük kutu', 'pencere gibi kareler', 'karelaj',
    'kafes', 'uygulamalar listesi',
  ],
};
