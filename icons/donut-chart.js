import { round } from '#draw';

export const about = {
  name: { en: 'Donut chart', tr: 'Halka grafik' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['doughnut chart', 'ring chart', 'donut graph', 'share of total'],
    tr: ['simit grafik', 'halka grafiği', 'halkalı grafik', 'pay grafiği'],
  },
};

export function draw(p) {
  const inner = 5.6;
  const at = (r, degrees) =>
    `${round(12 + r * Math.sin((degrees * Math.PI) / 180))} ${round(12 - r * Math.cos((degrees * Math.PI) / 180))}`;
  // Straight, parallel gaps: the same distance to the middle of the gap at both radii.
  const air = p.simple ? 1 : 0.85;
  const turn = (r) => (Math.asin(air / r) * 180) / Math.PI;
  const slice = (from, to) => {
    const large = to - from > 180 ? 1 : 0;
    return (
      `M${at(10, from + turn(10))}A10 10 0 ${large} 1 ${at(10, to - turn(10))}` +
      `L${at(inner, to - turn(inner))}A${inner} ${inner} 0 ${large} 0 ${at(inner, from + turn(inner))}z`
    );
  };
  return { solid: [slice(0, 195), slice(195, 290), slice(290, 360)] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'round chart with a hole', 'hollow in the middle', 'ring graph', 'spending by category',
    'budget split', 'market share', 'traffic sources', 'portfolio split', 'storage used',
    'circle split into parts', 'parts of a whole', 'expenses at a glance', 'slices around a hole',
    'percentage ring', 'sales by region', 'hollow pie', 'where my money goes', 'pie with a hole',
    'colored ring', 'percent of each category', 'dashboard circle widget', 'device breakdown',
    'survey results', 'budget overview', 'proportions', 'segments in a ring', 'vote share',
  ],
  tr: [
    'ortası boş pasta grafik', 'ortası delik grafik', 'daire dilimleri', 'dilimli halka',
    'harcamalarım nereye gitti', 'kategoriye göre harcama', 'bütçe dağılımı', 'pazar payı',
    'portföy dağılımı', 'trafik kaynakları', 'yüzdelik halka', 'bütünün parçaları',
    'gider dağılımı', 'donut grafik', 'bölünmüş çember', 'simit şeklinde grafik',
    'satışların dağılımı', 'ortası boş yuvarlak grafik', 'renkli çember grafik', 'yüzde kaçı ne',
    'harcama özeti', 'dilim dilim çember', 'anket sonucu yüzdeleri', 'kategori payları',
    'cihaz dağılımı', 'dairesel rapor', 'panelde yuvarlak grafik', 'depolama kullanımı',
    'oran gösteren halka', 'gelir kaynakları', 'oy oranları',
  ],
};
