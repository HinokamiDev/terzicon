import { path } from '#draw';

export const about = {
  name: { en: 'Spreadsheet', tr: 'Elektronik tablo' },
  topic: 'Time and documents',
  sectors: ['software', 'finance'],
  words: {
    en: ['worksheet', 'table file', 'workbook', 'xls'],
    tr: ['tablo dosyası', 'çalışma sayfası', 'hesap çizelgesi', 'csv'],
  },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [4, 2],
          [14.6, 2, 0.3],
          [20, 7.4, 0.3],
          [20, 22],
          [4, 22],
        ],
        p,
      ),
    ],
    details: ['M4 10.2H20M4 15.6H20M10.6 10.2V22'],
    cutouts: ['M0 10.2H24M0 15.6H24M10.6 10.2V24'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'spreadsheet', 'cells', 'export to sheet', 'data file', 'ledger', 'tabular data',
    'page with a grid', 'download as table', 'import a list', 'bulk upload file', 'budget file',
    'formulas', 'price list file', 'export data', 'accounting sheet', 'stock list file', 'excel',
    'xlsx', 'grid paper file', 'file that adds things up', 'pivot table', 'balance sheet file',
    'keep track of expenses file', 'timesheet', 'customer list file', 'sum a column',
    'number crunching',
  ],
  tr: [
    'elektronik tablo', 'tablo belgesi', 'hücreler', 'tablo indir', 'fiyat listesi dosyası',
    'dışa aktar tablo', 'muhasebe tablosu', 'veri dosyası', 'kareli belge', 'tablo olarak indir',
    'xls', 'toplu ürün yükleme dosyası', 'bütçe dosyası', 'formüllü tablo', 'stok listesi dosyası',
    'listeyi içe aktar', 'eksel', 'eksel dosyası', 'exel tablosu', 'satır sütun dolu belge',
    'kareli defter gibi belge', 'gelir gider tablosu tutmak', 'hesapları yazdığım dosya',
    'toplama yaptıran sayfa', 'puantaj', 'cetvel dosyası', 'bilanço dosyası', 'vardiya çizelgesi',
    'müşteri listesi dosyası',
  ],
};
