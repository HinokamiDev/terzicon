import { capInset, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Line chart', tr: 'Çizgi grafik' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['statistics', 'report', 'analytics', 'price history'],
    tr: ['istatistik', 'rapor', 'gidişat', 'fiyat geçmişi'],
  },
  aliases: { sfSymbols: ['chart.line.uptrend.xyaxis', 'chart.xyaxis.line'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      line(
        [
          [2 + half, 2 + capInset(p)],
          [2 + half, 22 - half],
          [22 - capInset(p), 22 - half],
        ],
        evenRadius(p, 2),
      ),
      line(
        [
          [7, 15.2],
          [11, 10.2],
          [14.6, 13.4],
          [20.4 - capInset(p) * 0.5, 5.6],
        ],
        evenRadius(p, 0.8),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'line graph', 'graph', 'plot', 'chart', 'zigzag line', 'over time', 'ups and downs', 'metrics',
    'insights', 'dashboard', 'performance report', 'sales chart', 'website traffic', 'stock chart',
    'data analysis', 'track progress', 'how has it changed', 'monthly report', 'fluctuation',
    'monitor results', 'exchange rate chart',
  ],
  tr: [
    'inişli çıkışlı çizgi', 'zikzak çizgi', 'grafik', 'eğri', 'zaman içinde değişim',
    'aylara göre değişim', 'günlük değişim', 'fiyat nasıl değişmiş', 'analiz', 'veri analizi',
    'performans raporu', 'satış grafiği', 'ziyaretçi grafiği', 'borsa grafiği', 'kur grafiği',
    'takip ekranı', 'gösterge paneli', 'rakamları göster', 'sonuçları izle', 'geçen aya göre nasıl',
    'ölçüm sonuçları', 'raporlarım', 'noktaları birleştiren çizgi', 'dalgalanma',
    'kan değerlerim nasıl gidiyor',
  ],
};
