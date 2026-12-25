import { path, rect } from '#draw';

export const about = {
  name: { en: 'Chart', tr: 'Grafik' },
  label: { en: 'Statistics', tr: 'İstatistikler' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['bar chart', 'analytics', 'statistics', 'data usage', 'report'],
    tr: ['istatistik', 'analiz', 'rapor', 'veri kullanımı'],
  },
  aliases: { sfSymbols: ['chart.bar'], lucide: ['chart-column', 'chart-bar'] },
};

export function draw(p) {
  return {
    body: [path(rect(2.2, 2.2, 19.6, 19.6), p)],
    details: ['M7.6 17V12.6M12 17V7M16.4 17V10.2'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'chart', 'graph', 'bar chart', 'statistics', 'analytics', 'report', 'data', 'insights', 'stats',
    'metrics', 'performance', 'dashboard chart', 'how are we doing', 'sales numbers', 'growth',
    'trends', 'see results', 'vertical bars', 'monthly summary', 'visitor numbers', 'figures',
    'business overview', 'diagram', 'track progress', 'line chart', 'growth chart',
  ],
  tr: [
    'grafik', 'istatistik', 'çubuk grafik', 'analiz', 'rapor', 'sütunlar', 'veriler',
    'sayılara bak', 'satış raporu', 'performans', 'analitik', 'grafikler', 'ölçüm sonuçları',
    'yükselen çubuklar', 'karşılaştırma tablosu', 'ne kadar satmışız', 'işler nasıl gidiyor',
    'büyüme', 'artış azalış', 'gidişat', 'sayısal özet', 'boy boy çubuklar', 'ziyaretçi sayıları',
    'gelir gider durumu', 'aylık özet', 'trend', 'diyagram', 'şema', 'sonuçları gör',
    'kaç kişi girmiş', 'rakamlarla durum', 'çizgi grafik', 'eğilim', 'yükselen çizgi', 'artış',
    'satış grafiği', 'performans raporu', 'büyüme grafiği', 'sonuçlarım', 'borsa çizgisi',
  ],
};
