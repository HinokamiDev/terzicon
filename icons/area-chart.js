import { capInset, evenRadius, line, path } from '#draw';

export const about = {
  name: { en: 'Area chart', tr: 'Alan grafiği' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['area graph', 'filled line chart', 'mountain chart', 'volume over time'],
    tr: ['alan grafik', 'dolgulu grafik', 'dolu çizgi grafik', 'hacim grafiği'],
  },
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
    ],
    solid: [
      path(
        [
          [6, 18.2, 0.5],
          [6, 14.4],
          [10.6, 9.4],
          [14.4, 12.8],
          [21.4, 6],
          [21.4, 18.2, 0.5],
        ],
        evenRadius(p, 0.9),
      ),
    ],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'filled graph', 'shaded chart', 'area under the line', 'traffic over time', 'total over time',
    'usage over time', 'cumulative chart', 'growth chart', 'mountain shaped graph', 'revenue chart',
    'analytics chart', 'filled curve', 'stacked area', 'storage usage graph',
    'energy use over time', 'looks like hills', 'mountains on a graph', 'colored below the line',
    'elevation profile', 'visitor statistics', 'trend with fill', 'monthly visitors', 'disk usage',
    'altitude graph', 'sales report graph', 'sparkline filled', 'how much over months',
  ],
  tr: [
    'altı dolu grafik', 'altı boyalı çizgi', 'içi dolu grafik', 'dağ gibi grafik',
    'zaman içinde toplam', 'kullanım grafiği', 'ziyaret hacmi', 'birikimli grafik',
    'büyüme grafiği', 'gelir grafiği', 'yığılmış alan', 'tüketim grafiği', 'doluluk grafiği',
    'taralı grafik', 'eğrinin altındaki alan', 'dağ silueti', 'tepeler gibi grafik',
    'altı boyanmış çizgi grafik', 'kum tepesi', 'içi boyalı eğri', 'trafik ne kadar arttı',
    'aylık ziyaretçi', 'disk kullanımı', 'rapor ekranı', 'satış raporu grafiği', 'alan çart',
    'hisse geçmişi', 'yükselti profili', 'rakım grafiği', 'veri görselleştirme',
    'sürekli değişen miktar',
  ],
};
