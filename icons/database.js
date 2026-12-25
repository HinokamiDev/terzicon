export const about = {
  name: { en: 'Database', tr: 'Veritabanı' },
  topic: 'Software and work',
  sectors: ['software'],
  words: {
    en: ['data', 'server', 'storage', 'records'],
    tr: ['veri', 'sunucu', 'depolama', 'kayıtlar'],
  },
  aliases: { sfSymbols: ['cylinder.split.1x2'] },
};

export function draw(p) {
  return {
    body: ['M4 5.6C4 3.4 7.6 2 12 2S20 3.4 20 5.6V18.4C20 20.6 16.4 22 12 22S4 20.6 4 18.4z'],
    details: p.simple
      ? ['M4 7.6C5 9.6 8.4 10.4 12 10.4S19 9.6 20 7.6']
      : [
          'M4 6.4C4.8 8.4 8.2 9.4 12 9.4S19.2 8.4 20 6.4',
          'M4 12.6C4.8 14.6 8.2 15.6 12 15.6S19.2 14.6 20 12.6',
        ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'where is my data kept', 'customer records', 'stacked discs', 'stack of cylinders',
    'barrel shape', 'data warehouse', 'data center', 'big data', 'store information',
    'knowledge base data', 'query records', 'backend', 'file database', 'database file', 'sql',
    'sql file', 'database', 'db', 'data file', 'backup file', 'records', 'data storage', 'db dump',
    'export data', 'document database',
  ],
  tr: [
    'bilgiler nerede tutuluyor', 'verilerim nerede', 'müşteri kayıtları', 'üst üste diskler',
    'üst üste yuvarlak katlar', 'fıçı gibi şekil', 'bilgi bankası', 'bilgi deposu', 'veri merkezi',
    'kayıtları ara', 'stok kayıtları', 'büyük veri', 'verileri sakla', 'arşiv kayıtları',
    'sistem kayıtları', 'veritabanı dosyası', 'veri dosyası', 'veritabanı', 'sql dosyası',
    'yedek dosyası', 'kayıtlar', 'veri yedeği', 'veri deposu', 'dışa aktarılan veri',
    'silindir işaretli belge', 'veri tabanı', 'kayıt dosyası', 'veri döküm', 'yedekten yükle',
    'veriler',
  ],
};
