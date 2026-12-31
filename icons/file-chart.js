import { path } from '#draw';

export const about = {
  name: { en: 'File chart', tr: 'Grafik dosyası' },
  topic: 'Time and documents',
  sectors: ['finance', 'software'],
  words: {
    en: ['report file', 'chart document', 'analytics report', 'statistics file'],
    tr: ['rapor dosyası', 'istatistik dosyası', 'analiz raporu', 'grafikli belge'],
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
    details: [
      p.simple
        ? 'M8.2 17.4V15M12 17.4V10.4M15.8 17.4V13'
        : 'M8.2 17.6V15M12 17.6V10.2M15.8 17.6V12.8',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'monthly report', 'download report', 'page with a chart', 'page with bars', 'sales report',
    'annual report', 'export report', 'financial report', 'quarterly results', 'performance report',
    'document with a graph', 'data report', 'reports page', 'market research', 'report ready',
    'create a report', 'paper with bars', 'reporting', 'view report', 'business report',
    'budget report', 'print the statistics', 'weekly stats document', 'generate report',
    'kpi document', 'report for the boss',
  ],
  tr: [
    'aylık rapor', 'raporu indir', 'satış raporu', 'yıllık rapor', 'faaliyet raporu', 'mali rapor',
    'içinde grafik olan sayfa', 'grafikli sayfa', 'performans raporu', 'raporlarım',
    'rapor oluştur', 'raporu dışa aktar', 'çeyrek sonuçları', 'veri raporu', 'pazar araştırması',
    'rapor hazır', 'sütunlu sayfa', 'çubuk grafikli kağıt', 'patrona giden rapor',
    'gelir gider raporu', 'raporu görüntüle', 'analiz çıktısı', 'rapor al', 'raporlama',
    'sunumluk rapor', 'bütçe raporu', 'sonuç belgesi', 'veri dökümü', 'istatistikleri indir',
  ],
};
