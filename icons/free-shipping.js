import { ellipse } from '#draw';
import { draw as drawDelivery } from './delivery.js';

export const about = {
  name: { en: 'Free shipping', tr: 'Ücretsiz kargo' },
  topic: 'Orders and delivery',
  sectors: ['shopping', 'logistics'],
  words: {
    en: ['free delivery', 'no shipping cost', 'zero shipping fee'],
    tr: ['kargo bedava', 'bedava kargo', 'ücretsiz teslimat', 'kargo sıfır lira'],
  },
};

/** The delivery truck with a zero on its side: that is what the shipping costs. */
export function draw(p) {
  const truck = drawDelivery(p);
  const zero = ellipse(1.9, 2.6, 0, 7.7, 10);
  const [box, cab, floor, ...wheels] = truck.lines;
  return {
    ...truck,
    lines: [box, cab, floor, zero, ...wheels],
    selected: { ...truck.selected, details: [zero] },
  };
}

export const options = { maxWeight: 2.1, accent: 'lines 3' };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'free shipping', 'free delivery', 'no delivery fee', 'shipping is on us', 'zero shipping cost',
    'delivery for nothing', 'how much is shipping', 'free shipping over', 'ships free',
    'no shipping charge', 'shipping included', 'postage free', 'truck with a zero',
    'we pay the shipping', 'shipping costs nothing', 'dont want to pay shipping', 'free postage',
    'spend more for free shipping', 'free delivery truck', 'complimentary shipping', 'no postage',
    'zero delivery cost', 'freight free', 'free home delivery', 'free shipping threshold',
    'lorry with zero price', 'shipping fee waived',
  ],
  tr: [
    'ücretsiz kargo', 'kargo bedava', 'bedava kargo', 'kargo bizden', 'kargo ücreti yok',
    'kargo parası ödeme', 'kargo kaç para', 'ücretsiz teslimat', 'kargo sıfır lira',
    'şu tutarın üstü kargo bedava', 'kargo dahil', 'ücretsiz gönderim', 'bedava teslimat',
    'kargo ücretsiz mi', 'kargosu bizden', 'üstünde sıfır yazan kamyon',
    'kargoya para vermek istemiyorum', 'nakliye bedava', 'navlunsuz', 'posta ücreti alınmaz',
    'ücretsiz kargo limiti', 'sepete ekle kargo bedava olsun', 'kargo ücreti bizden', 'fri şiping',
    'beleş kargo', 'parasız gönderim', 'ücretsiz kargo fırsatı', 'bedava getiren kamyon',
    'kargo barajı', 'eve ücretsiz getirme', 'gönderim ücreti sıfır',
  ],
};
