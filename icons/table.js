import { path, rect } from '#draw';

export const about = {
  name: { en: 'Table', tr: 'Tablo' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['spreadsheet', 'rows and columns', 'data table', 'size chart', 'sheet'],
    tr: ['satır ve sütun', 'liste tablosu', 'çizelge', 'hesap tablosu', 'ölçü tablosu'],
  },
  aliases: { sfSymbols: ['tablecells'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.6, 3, 18.8, 18), p)],
    details: ['M2.6 9H21.4M2.6 15H21.4M9.4 9V21'],
    cutouts: ['M0 9H24M0 15H24M9.4 9V24'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'grid of cells', 'cells', 'columns and rows', 'insert table', 'add table', 'which size am i',
    'sizing table', 'measurements', 'comparison table', 'price table', 'price list', 'tabular data',
    'chart with rows', 'organised data', 'league table', 'matrix', 'timetable', 'data grid',
    'spec table', 'installment table', 'boxes with lines',
  ],
  tr: [
    'bedenimi nasıl bulurum', 'beden tablosu', 'hangi beden olur', 'kaç beden giyerim',
    'ölçülerine bakayım', 'özellik tablosu', 'teknik özellikler tablosu', 'karşılaştırma tablosu',
    'fiyat tablosu', 'fiyat listesi', 'taksit tablosu', 'cetvel', 'kutucuklu liste',
    'çizgili kutular', 'ızgara çizgili', 'satırlar', 'sütunlar', 'hücre', 'tablo ekle',
    'tablo oluştur', 'verileri düzenli göster', 'puan cetveli', 'program çizelgesi', 'kareli liste',
    'rakamları yan yana gör',
  ],
};
