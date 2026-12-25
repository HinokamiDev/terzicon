import { circle, line, noRadius } from '#draw';

export const about = {
  name: { en: 'Fast delivery', tr: 'Hızlı teslimat' },
  hint: { en: 'The speed of delivery is the point.', tr: 'Teslimatın hızı öne çıkıyor.' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: { en: ['express', 'same day delivery'], tr: ['aynı gün teslimat', 'ertesi gün teslimat'] },
};

export function draw(p) {
  return {
    body: [circle(14, 12, 8)],
    details: [
      line(
        [
          [14, 7.6],
          [14, 12.4],
          [17, 14],
        ],
        noRadius(p),
      ),
    ],
    lines: [p.roundCaps ? 'M3 7.4H5.2M3 12H4M3 16.6H5.2' : 'M2 7.4H5.4M2 12H4.2M2 16.6H5.4'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'fast delivery', 'express delivery', 'same day delivery', 'next day delivery',
    'express shipping', 'quick delivery', 'rush delivery', 'speedy shipping', 'priority shipping',
    'get it today', 'fast truck', 'instant delivery', 'i need it by tonight', 'cant wait',
    'in a hurry', 'arrives tomorrow', 'within hours', 'speeding truck', 'courier', 'asap shipping',
    'overnight', 'get it fast', 'will it come tomorrow', 'urgent order',
  ],
  tr: [
    'hızlı teslimat', 'hızlı kargo', 'aynı gün teslimat', 'ertesi gün teslimat', 'hemen gelsin',
    'ekspres kargo', 'acil teslimat', 'hızlı gönderi', 'bugün kapında', 'yarın elinde',
    'hız çizgili kamyon', 'çabuk gelsin', 'hızlı sevkiyat', 'bugün kargoda', 'çok acelem var',
    'akşama lazım', 'yarına yetişir mi', 'bekleyemem', 'uçarak gelsin', 'anında kapında',
    'rüzgar gibi', 'jet hızında', 'saatler içinde', 'aynı gün elimde olsun', 'bir saatte getir',
    'öncelikli gönderim', 'yıldırım hızında', 'vızır vızır giden kamyon', 'kurye', 'motokurye',
  ],
};
