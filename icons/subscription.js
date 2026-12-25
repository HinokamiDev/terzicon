import { capInset, line, noRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Subscription', tr: 'Abonelik' },
  topic: 'Payment',
  sectors: ['shopping', 'software', 'finance'],
  words: {
    en: ['recurring payment', 'membership plan', 'auto-renewal', 'monthly plan'],
    tr: ['üyelik planı', 'aylık ödeme', 'otomatik yenileme', 'düzenli ödeme'],
  },
};

/** The calendar of the appointment icon that starts over again. */
export function draw(p) {
  const top = 2 + capInset(p);
  return {
    body: [path(rect(2.5, 4, 19, 18), p)],
    details: ['M2.5 9.2H21.5'],
    cutouts: ['M0 9.2H24'],
    gap: ['M10.8 9.6H24V24H10.8z'],
    lines: [
      `M7.5 ${top}V5M16.5 ${top}V5`,
      'M20.4 15.9A4.1 4.1 0 1 0 20.6 18.2',
      line(
        [
          [20.8, 13],
          [20.8, 16],
          [17.8, 16],
        ],
        noRadius(p),
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'subscription', 'monthly plan', 'cancel my subscription', 'renew subscription', 'auto renewal',
    'recurring payment', 'every month', 'membership renewal', 'manage my plan', 'billing period',
    'yearly plan', 'subscribe and save', 'regular delivery', 'next billing date',
    'subscription ended', 'calendar with arrow', 'keeps charging me monthly',
    'pause my subscription', 'free trial ending', 'upgrade my plan', 'choose a plan', 'monthly box',
    'cancel anytime', 'membership dues', 'magazine subscription', 'auto pay every month',
    'stop the renewal',
  ],
  tr: [
    'abonelik', 'aboneliğim', 'abonelik iptali', 'aboneliği yenile', 'otomatik yenileme',
    'her ay ödeme', 'aylık plan', 'yıllık plan', 'düzenli ödeme', 'üyelik yenileme',
    'planımı değiştir', 'abone ol', 'aboneliğim bitti', 'sonraki ödeme tarihi', 'her ay gelsin',
    'düzenli sipariş', 'dönen oklu takvim', 'aboneliğimi durdurmak istiyorum',
    'kartımdan her ay para çekiyor', 'deneme süresi bitince ücret', 'üyeliği dondur', 'abonman',
    'premium üyelik', 'paketini yükselt', 'yenileme tarihi yaklaşıyor', 'aylık aidat',
    'dergi aboneliği', 'dijital platform üyeliği', 'paketimi iptal et', 'abonelik seçenekleri',
    'aidat takvimi', 'sabskripşın',
  ],
};
