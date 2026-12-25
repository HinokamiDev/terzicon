import { line, noRadius } from '#draw';

export const about = {
  name: { en: 'Price drop', tr: 'Düşen fiyat' },
  label: { en: 'Price drop', tr: 'Fiyatı düşen' },
  hint: { en: 'The price is lower than before.', tr: 'Fiyat öncekine göre düştü.' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: {
    en: ['lowest price', 'trending down'],
    tr: ['en düşük fiyat', 'fiyatı düştü', 'fiyat düşüşü', 'azalan', 'trend down'],
  },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    lines: [
      line(
        [
          [3.4, 6.8],
          [9, 12.4],
          [13.2, 8.2],
          [21 - half, 16 + half],
        ],
        noRadius(p),
      ),
      line(
        [
          [21.4 - half, 10.4],
          [21.4 - half, 18.2 - half],
          [13.6, 18.2 - half],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.5 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'price drop', 'price dropped', 'lowest price', 'price decrease', 'cheaper now', 'reduced price',
    'falling price', 'trending down', 'price fell', 'price cut', 'best price yet', 'downward chart',
    'price history low', 'waiting until its cheaper', 'tell me when it drops', 'used to cost more',
    'good time to buy', 'line going down', 'all time low', 'less than last week', 'was now price',
    'declining graph', 'down from yesterday', 'new lower price', 'watch the price',
  ],
  tr: [
    'düşen fiyat', 'fiyat düşüşü', 'fiyatı düştü', 'fiyat indi', 'en düşük fiyat', 'ucuzladı',
    'azalan fiyat', 'aşağı giden grafik', 'fiyat alarmı düşüş', 'son günlerin en ucuzu',
    'fiyatı geriledi', 'daha ucuz oldu', 'eksiye giden çizgi', 'fiyat takibi',
    'biraz bekleyeyim ucuzlasın', 'düşünce haber verin', 'dünden ucuz', 'tam alma zamanı',
    'zam değil indi', 'eskiden daha pahalıydı', 'aşağı kıvrılan çizgi', 'inen grafik',
    'otuz günün dibi', 'geçen haftadan ucuz', 'yeni fiyatıyla', 'fiyatı kırıldı', 'düşüşte',
    'değer kaybı', 'borsa düştü gibi', 'şimdi al fiyat dipte',
  ],
};
