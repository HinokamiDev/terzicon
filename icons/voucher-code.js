import { capInset, circle, evenRadius, line, path, rect, round, textLines } from '#draw';

export const about = {
  name: { en: 'Voucher code', tr: 'Kupon kodu' },
  topic: 'Price and offers',
  sectors: ['shopping'],
  words: {
    en: ['coupon code', 'promo code', 'discount code', 'cut-out coupon'],
    tr: ['indirim kodu', 'promosyon kodu', 'kampanya kodu', 'kupon'],
  },
};

/** Scissors cut out the coupon along its lower edge. */
export function draw(p) {
  const half = p.weight / 2;
  const y = 16.4;
  const r = 3.1;
  const soft = evenRadius(p, 2.2);
  const code = textLines(p, [
    [7.4, 6, 9],
    [7.4, 10.5, 13.5],
    [7.4, 15, 18],
  ]).join('');
  const scissors = [
    circle(22 - r, round(y - 2.7), round(r - half)),
    circle(22 - r, round(y + 2.7), round(r - half)),
    `M16.6 ${y - 1.4}L8.8 ${y + 2.6}M16.6 ${y + 1.4}L8.8 ${y - 2.6}`,
  ];
  return {
    lines: [
      line(
        [
          [round(6.6 - capInset(p)), y],
          [2 + half, y],
          [2 + half, 2 + half],
          [22 - half, 2 + half],
          [22 - half, round(9.6 - capInset(p))],
        ],
        soft,
      ),
      code,
      ...scissors,
    ],
    selected: {
      body: [path(rect(2, 2, 20, y + half - 2), soft)],
      details: [code],
      gap: ['M14 9.8H24V24H7V11.8H13z'],
      lines: scissors,
    },
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'voucher code', 'promo code', 'coupon code', 'discount code', 'enter a code', 'i have a coupon',
    'apply coupon', 'code does not work', 'cut out coupon', 'clip a coupon', 'scissors and coupon',
    'promotional code', 'use my voucher', 'code at checkout', 'coupon with dashed line',
    'referral code', 'coupon expired', 'invalid promo code', 'got a code from influencer',
    'welcome discount', 'redeem code', 'first order code', 'tear off coupon', 'copy the code',
    'perforated paper slip', 'discount voucher', 'money off coupon', 'gift code',
  ],
  tr: [
    'kupon kodu', 'indirim kodu', 'promosyon kodu', 'kod gir', 'kuponum var', 'kuponu uygula',
    'kod çalışmıyor', 'kampanya kodu', 'kupon kes', 'kuponlarım', 'makasla kesilen kupon',
    'sepette kod kullan', 'hediye kodu', 'kod nereye yazılıyor', 'indirim kuponu gir',
    'kesik çizgili kupon', 'kuponum geçersiz diyor', 'kuponun süresi dolmuş',
    'ilk alışverişe özel kod', 'hoş geldin indirimi', 'influencer kodu', 'gazeteden kesilen kupon',
    'kupon kodu ekle', 'aktivasyon kodu gir', 'çek kodu', 'davetiye kodu',
    'kasada gösterilen kupon', 'delikli kesik kağıt', 'indirim çeki', 'arkadaşına kod gönder',
  ],
};
