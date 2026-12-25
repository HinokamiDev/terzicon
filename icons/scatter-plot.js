import { capInset, circle, evenRadius, line } from '#draw';

export const about = {
  name: { en: 'Scatter plot', tr: 'Dağılım grafiği' },
  topic: 'Software and work',
  sectors: ['software', 'education'],
  words: {
    en: ['scatter chart', 'scatter graph', 'xy chart', 'dot plot'],
    tr: ['nokta grafiği', 'saçılım grafiği', 'serpilme diyagramı', 'xy grafiği'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  const r = p.simple ? 1.75 : 1.65;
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
      circle(8, 15.4, r),
      circle(9.6, 8.6, r),
      circle(13.8, 12.6, r),
      circle(15.8, 5.4, r),
      circle(19.6, 10, r),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'dots on a graph', 'scattered dots', 'points on axes', 'correlation', 'compare two variables',
    'data points', 'distribution of values', 'outliers', 'regression', 'statistics homework',
    'cluster of points', 'relationship between two things', 'bubble chart', 'spread of data',
    'random dots chart', 'are these two related', 'dots everywhere chart', 'height versus weight',
    'data science', 'trend line', 'clustering', 'excel dots chart', 'research results plot',
    'sprinkled dots', 'plot my measurements', 'scattergram', 'regression line',
  ],
  tr: [
    'noktalı grafik', 'dağınık noktalar', 'eksende noktalar', 'korelasyon',
    'iki değişkeni karşılaştır', 'veri noktaları', 'değerlerin dağılımı', 'aykırı değer',
    'regresyon', 'istatistik ödevi', 'nokta kümesi', 'iki şey arasındaki ilişki',
    'verinin yayılımı', 'saçılmış veriler', 'balon grafik', 'grafikte yıldız gibi noktalar',
    'benek benek grafik', 'boy kilo ilişkisi', 'aralarında bağ var mı', 'sıkeyter',
    'istatistik tablosu noktalı', 'saçılma diyagramı', 'kümeleme analizi', 'excelde noktalı grafik',
    'veri bilimi', 'araştırma sonuçları noktaları', 'rastgele serpilmiş',
    'laboratuvar ölçümleri grafiği', 'ölçüm sonuçlarını noktala', 'trend çizgisi',
  ],
};
