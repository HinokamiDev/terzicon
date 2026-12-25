import { path, rect } from '#draw';

export const about = {
  name: { en: 'Card', tr: 'Kart' },
  hint: { en: 'A bank or credit card.', tr: 'Banka ya da kredi kartı.' },
  topic: 'Payment',
  sectors: ['shopping', 'logistics', 'finance'],
  words: {
    en: ['pay', 'payment', 'credit card', 'payment method'],
    tr: ['kredi kartı', 'banka kartı', 'ödeme yöntemi', 'kartlarım'],
  },
  aliases: { sfSymbols: ['creditcard'], lucide: ['credit-card'] },
};

export function draw(p, behindSign) {
  const number = `M6 15H${behindSign ? 9 : 10.4}`;
  return {
    body: [path(rect(2, 4.4, 20, 15.2), p)],
    details: [`M2 9.6H22${number}`],
    cutouts: [`M0 9.6H24${number}`],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'card', 'credit card', 'debit card', 'bank card', 'payment method', 'pay by card', 'my cards',
    'checkout', 'payment', 'card details', 'installments', 'plastic money', 'tap to pay', 'swipe',
    'sixteen digit number', 'contactless', 'charge it', 'which cards do you accept', 'pay monthly',
    'credit limit', 'virtual card', 'billing method', 'magnetic stripe',
  ],
  tr: [
    'kart', 'kredi kartı', 'banka kartı', 'kartlarım', 'ödeme yöntemi', 'kartla öde', 'ödeme',
    'taksit', 'kartım', 'ödeme kartı', 'çipli kart', 'kartla ödemek istiyorum', 'pay',
    'hesap kartı', 'kart bilgileri', 'plastik para', 'cüzdandaki dikdörtgen',
    'on altı haneli numara', 'üzerinde numara yazan', 'pos', 'temassız öde', 'çekim yapılsın',
    'ekstre', 'kart limitim', 'hangi kartlar geçiyor', 'vade farksız', 'taksit seçenekleri',
    'kasada kart uzat', 'sanal kart', 'banka plastiği', 'manyetik şeritli',
  ],
};
