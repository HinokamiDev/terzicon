import { evenRadius, ground, path, rect, round } from '#draw';

export const about = {
  name: { en: 'Histogram', tr: 'Histogram' },
  topic: 'Software and work',
  sectors: ['education', 'software'],
  words: {
    en: ['frequency chart', 'bell curve', 'frequency distribution', 'data distribution'],
    tr: ['sıklık grafiği', 'frekans grafiği', 'çan eğrisi', 'frekans dağılımı'],
  },
};

export function draw(p) {
  // A narrow seam between the bars: they stand side by side, unlike the bars of `chart`.
  const seam = p.simple ? 1.25 : 1.1;
  const wide = (20 - 4 * seam) / 5;
  const tops = [13.4, 6.4, 2, 8.6, 14.8];
  const floor = 20.6 - p.weight;
  return {
    lines: [ground(p)],
    solid: tops.map((y, i) =>
      path(
        rect(round(2 + i * (wide + seam)), y, round(wide), round(floor - y)),
        evenRadius(p, 0.6),
      ),
    ),
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'normal distribution', 'bars side by side', 'bars without gaps', 'how often each value occurs',
    'grouped data', 'bins', 'skewed data', 'exam score distribution', 'age distribution',
    'statistics class', 'tall in the middle', 'five bars', 'number of values per range',
    'photo histogram', 'exposure graph', 'spread of the data', 'touching bars', 'hill shaped bars',
    'price range filter', 'exam grades graph', 'count per interval', 'gaussian',
    'camera light graph', 'distribution of values', 'statistics plot', 'columns with no space',
  ],
  tr: [
    'normal dağılım', 'bitişik sütunlar', 'yan yana çubuklar', 'sütunları bitişik grafik',
    'not dağılımı', 'yaş dağılımı', 'gruplandırılmış veri', 'veri aralıkları',
    'hangi değerden kaç tane var', 'istatistik dersi', 'ortası yüksek grafik', 'sınıf aralığı',
    'kaç kere tekrar etmiş', 'pozlama grafiği', 'verinin yayılımı', 'sıklık tablosu',
    'merdiven gibi sütunlar', 'aralıksız sütunlar', 'ortada yükselen sütunlar',
    'tepe gibi sütunlar', 'değerlerin dağılımı', 'sınav notları grafiği', 'fotoğraf ışık grafiği',
    'kaç kişi hangi aralıkta', 'istatistik', 'fiyat aralığı filtresi', 'verinin dağılımı',
    'ölçüm sıklığı', 'spss', 'çubuklar bitişik',
  ],
};
