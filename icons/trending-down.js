import { capInset, line, noRadius, tipInset } from '#draw';

export const about = {
  name: { en: 'Trending down', tr: 'Düşüş' },
  topic: 'Software and work',
  sectors: ['finance', 'software'],
  words: {
    en: ['decline', 'falling', 'loss', 'going down'],
    tr: ['aşağı giden ok', 'azalma', 'zarar', 'değer kaybı'],
  },
};

export function draw(p) {
  const x = 22 - tipInset(p) * 0.6;
  const e = 22 - p.weight / 2;
  return {
    lines: [
      line(
        [
          [2.6 + capInset(p), 6.4],
          [8.8, 12.8],
          [13, 9],
          [x - 0.6, 17.4],
        ],
        noRadius(p),
      ),
      line(
        [
          [15.2, 18],
          [e, 18],
          [e, 11.2],
        ],
        noRadius(p),
      ),
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'downtrend', 'decrease', 'dropping', 'down arrow zigzag', 'sales are down', 'price drop',
    'going downhill', 'negative growth', 'losing value', 'performance drop', 'fewer visitors',
    'in the red', 'downward trend', 'shrinking', 'plunge', 'less than last month', 'decline chart',
    'top losers', 'costs went down', 'slump',
  ],
  tr: [
    'düşüş grafiği', 'düşen trend', 'azalıyor', 'geriliyor', 'aşağı yönlü', 'zikzak inen ok',
    'sağa aşağı ok', 'satışlar düştü', 'ciro azaldı', 'fiyat düştü', 'fiyatı inenler', 'gerileme',
    'kötüye gidiş', 'eksiye geçti', 'performans düşüyor', 'ziyaretçi azaldı', 'değeri eridi',
    'kayıptayım', 'inişte', 'çakılıyor', 'yüzde eksi', 'geçen aya göre az', 'negatif eğilim',
    'küçülme', 'düşüşte olanlar', 'maliyet azaldı',
  ],
};
