export const about = {
  name: { en: 'Pie chart', tr: 'Pasta grafik' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['share', 'percentage', 'breakdown', 'ratio'],
    tr: ['dağılım', 'oran', 'yüzde dağılımı'],
  },
  aliases: { sfSymbols: ['chart.pie'] },
};

export function draw() {
  return {
    body: ['M10.4 4A9 9 0 1 0 20 13.6H10.4z', 'M13.4 2A8.6 8.6 0 0 1 22 10.6H13.4z'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'circle chart', 'circular graph', 'donut chart', 'slices', 'slice of the pie', 'market share',
    'budget breakdown', 'spending breakdown', 'portfolio split', 'distribution', 'proportion',
    'parts of a whole', 'survey results', 'where does my money go', 'segments', 'asset allocation',
    'percent split', 'how much goes where', 'divided circle', 'expense categories',
  ],
  tr: [
    'daire grafik', 'yuvarlak grafik', 'dilimli daire', 'pasta dilimi', 'dilimlere ayrılmış',
    'bütçe dağılımı', 'gider dağılımı', 'yüzde kaç', 'kaçta kaçı', 'pazar payı', 'portföy dağılımı',
    'param nereye gidiyor', 'neye ne kadar harcadım', 'bütünün parçaları', 'paylaşım oranı',
    'anket sonucu', 'oranları göster', 'kategori dağılımı', 'harcama özeti', 'varlık dağılımı',
    'hisse payı', 'kim ne kadar pay aldı', 'yüzdelik dilim', 'bölünmüş daire', 'trafik kaynakları',
  ],
};
