import { capInset, line, noRadius, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Data import', tr: 'Veri içe aktar' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['import', 'import data', 'load data', 'bring in data'],
    tr: ['içe aktar', 'veri al', 'veri yükle', 'veri aktarımı'],
  },
};

export function draw(p) {
  const tip = round(18 - tipInset(p));
  const start = round(2 + capInset(p));
  const rim = 'M9.6 5.6C10.2 7.3 12.6 8.2 15.8 8.2S21.4 7.3 22 5.6';
  const head = line(
    [
      [tip - 3.2, 11.4],
      [tip, 14.6],
      [tip - 3.2, 17.8],
    ],
    noRadius(p),
  );
  return {
    // The store of a database with an opening in its wall.
    body: ['M9.6 5C9.6 3.2 12.4 2 15.8 2S22 3.2 22 5V19C22 20.8 19.2 22 15.8 22S9.6 20.8 9.6 19z'],
    details: [rim],
    lines: [`M${start} 14.6H${tip - 0.4}`, head],
    gap: [`M0 11.9H${round(9.7 + p.weight)}V17.3H0z`],
    selected: {
      details: [rim, `M8 14.6H${tip - 0.4}`, head],
      lines: [`M${start} 14.6H7`],
      gap: [],
    },
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'import csv', 'import from excel', 'import contacts', 'import products', 'add records in bulk',
    'bulk import', 'arrow into a cylinder', 'arrow into database', 'move my data in',
    'load a backup', 'migrate data here', 'data entry in bulk', 'ingest', 'feed the database',
    'bring my old data', 'import list', 'sync in records', 'switching from another app',
    'dont want to type everything', 'have a spreadsheet of clients', 'upload my customer list',
    'data migration', 'import xml', 'pull in records', 'load from file', 'bring contacts over',
    'etl', 'import wizard', 'transfer from old system',
  ],
  tr: [
    'içeri aktar', 'excelden aktar', 'csv yükle', 'rehberi içe aktar', 'ürünleri toplu yükle',
    'toplu kayıt ekle', 'toplu yükleme', 'silindire giren ok', 'veritabanına giren ok',
    'verilerimi taşı', 'eski verilerimi getir', 'listeyi içeri al', 'kayıtları al',
    'veritabanına yükle', 'veri girişi', 'dışarıdan veri al', 'veri beslemesi',
    'eski programdan geçiyorum', 'tek tek girmek istemiyorum', 'elimde excel listesi var',
    'müşteri listemi yükleyeyim', 'yuvarlak kutunun içine ok', 'import et', 'veriyi içeri çek',
    'veri göçü', 'eski siteden ürünleri taşı', 'xml yükle', 'stokları içeri aktar',
    'dosyadan yükle', 'muhasebeden veri çek', 'kişileri başka yerden getir',
  ],
};
