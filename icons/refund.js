import { capInset, circle, evenRadius, line, noRadius, path, rect, round, tipInset } from '#draw';

export const about = {
  name: { en: 'Refund', tr: 'Para iadesi' },
  topic: 'Payment',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['money back', 'reimbursement', 'chargeback', 'repayment'],
    tr: ['iade edilen para', 'geri ödeme', 'ücret iadesi', 'para geri'],
  },
};

/** The banknote goes back to where it came from. */
export function draw(p) {
  const x = round(2.6 + tipInset(p));
  return {
    body: [path(rect(2, 11, 20, 11), evenRadius(p, 2))],
    dots: [circle(12, 16.5, 1.9)],
    lines: [
      line(
        [
          [x + 3.2, 2.4],
          [x, 5.6],
          [x + 3.2, 8.8],
        ].map(([a, b]) => [round(a), b]),
        noRadius(p),
      ),
      line(
        [
          [round(x + 0.4), 5.6],
          [19.8, 5.6, { radius: 2.4 }],
          [19.8, round(8.6 - capInset(p) * 0.4)],
        ],
        p,
      ),
    ],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'refund', 'get my money back', 'money back', 'when will my refund arrive', 'refund to card',
    'refund status', 'reimbursement', 'money returned', 'full refund', 'partial refund', 'refunded',
    'request a refund', 'chargeback', 'amount paid back', 'refund not received', 'refund policy',
    'banknote with back arrow', 'i was charged twice', 'i want my cash back', 'you owe me money',
    'paid by mistake', 'didnt like it want money', 'overcharged', 'give the money back',
    'refund request form', 'deposit returned', 'credit back to my account', 'send my payment back',
  ],
  tr: [
    'para iadesi', 'param ne zaman yatar', 'paramı geri istiyorum', 'geri ödeme', 'ücret iadesi',
    'iade tutarı', 'iadem yattı mı', 'karta iade', 'param geri geldi', 'para geri', 'kısmi iade',
    'iade edildi', 'iade ödemesi', 'tutar hesaba geçti mi', 'param iade edilmedi', 'ücreti geri al',
    'koşulsuz para iadesi', 'paramı geri verin', 'beğenmezsen paran iade',
    'geri gönderdim param nerede', 'fazla para çekilmiş', 'iki kere çekildi', 'yanlışlıkla ödedim',
    'para bana dönsün', 'kesilen parayı geri yatır', 'rifand', 'ters ibraz', 'harcama itirazı',
    'iade talebi oluştur', 'bilet parasını geri almak', 'depozito iadesi',
  ],
};
