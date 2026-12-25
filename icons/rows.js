import { path, rect } from '#draw';

export const about = {
  name: { en: 'Rows', tr: 'Satırlar' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['row layout', 'split rows', 'add row'],
    tr: ['üç satır düzen', 'satırlara böl', 'satır ekle'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(3, 2, 18, 20), p)],
    details: ['M3 8.8H21M3 15.2H21'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rows', 'three rows', 'horizontal sections', 'stacked sections', 'row view', 'number of rows',
    'box with horizontal lines', 'stack vertically', 'horizontal panes', 'table rows', 'row height',
    'choose rows', 'split horizontally', 'one under another', 'horizontal dividers', 'manage rows',
    'freeze row', 'need one more line below', 'like shelves', 'like a chest of drawers',
    'split the box across', 'delete row', 'insert row', 'merge rows', 'three stacked bars',
    'spreadsheet row', 'lines going across', 'list row by row', 'banded layout',
  ],
  tr: [
    'satır', 'sıralar', 'yatay bölümler', 'alt alta bölmeler', 'satır sayısı', 'satır yüksekliği',
    'satır düzeni', 'yatay çizgili kutu', 'üçe bölünmüş kutu', 'alt alta diz', 'tablo satırları',
    'satırları ayarla', 'satır gizle göster', 'yatay şeritler', 'sayfayı enine böl',
    'üst üste üç bölüm', 'satırları seç', 'alta bir sıra daha lazım', 'tablo çok uzun',
    'kutuyu yatay böl', 'üst üste raflar gibi', 'çekmeceli dolap gibi', 'ranza gibi', 'rov',
    'alt alta üç kutu', 'satır sil', 'satır birleştir', 'listeyi satır satır göster',
    'excel satırı', 'başlık satırını dondur', 'yatay sıra', 'sıra sıra', 'üç katlı düzen',
  ],
};
