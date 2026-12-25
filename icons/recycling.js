import { round } from '#draw';

export const about = {
  name: { en: 'Recycling', tr: 'Geri dönüşüm' },
  topic: 'Weather and nature',
  sectors: ['core'],
  words: {
    en: ['recycle', 'recycle', 'recyclable', 'three arrows', 'waste', 'recycled packaging'],
    tr: ['geri dönüştür', 'atık', 'dönen üç ok', 'geri kazanım', 'çevreye duyarlı ambalaj'],
  },
  aliases: { sfSymbols: ['arrow.3.trianglepath'] },
};

export function draw() {
  const arrowAt = (k) => {
    const a = (k * 2 * Math.PI) / 3;
    const c = Math.cos(a);
    const q = Math.sin(a);
    return (x, y) =>
      `${round(12 + (x - 12) * c - (y - 13) * q)} ${round(13 + (x - 12) * q + (y - 13) * c)}`;
  };
  return {
    lines: [0, 1, 2].flatMap((k) => {
      const t = arrowAt(k);
      return [
        `M${t(8.1, 8.2)}L${t(10.5, 4.1)}Q${t(12, 1.9)} ${t(13.5, 4.1)}L${t(16.1, 8.5)}`,
        `M${t(17.5, 4.9)}L${t(16.4, 9)}L${t(12.3, 7.9)}`,
      ];
    }),
  };
}

export const options = { accent: 'lines 1 3 5', maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [ 'recycle', 'recycle this',
    'recycling symbol', 'recycling bin', 'reuse', 'sustainable', 'sustainability', 'eco friendly',
    'environmentally friendly', 'green product', 'zero waste', 'old phone disposal',
    'battery disposal', 'e waste', 'trade in old device', 'arrows in a triangle', 'chasing arrows',
    'sort your trash', 'made from recycled material', 'paper glass plastic', 'bottle deposit',
    'circular economy', 'reduce waste',
  ],
  tr: [
    'geri dönüşebilir', 'çöpe atma dönüştür', 'çöpü ayır', 'atık ayrıştırma',
    'pilleri nereye atacağım', 'atık pil', 'eski telefonumu ne yapayım',
    'eskiyi getir yeniyi götür', 'eski eşya toplama', 'sıfır atık', 'çevreci', 'doğa dostu',
    'çevre dostu ürün', 'yeniden kullan', 'sürdürülebilirlik', 'sürdürülebilir', 'dönüşüm kutusu',
    'üçgen oluşturan oklar', 'birbirini kovalayan oklar', 'kağıt cam plastik', 'plastik şişe topla',
    'elektronik atık', 'depozitolu şişe', 'yeşil ürün', 'ambalaj atığı',
    'geri dönüştürülmüş malzeme',
  ],
};
