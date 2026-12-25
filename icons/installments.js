import { line, maxRadius, path, rect } from '#draw';

export const about = {
  name: { en: 'Installments', tr: 'Taksit' },
  hint: { en: 'The payment is split.', tr: 'Ödeme bölünüyor.' },
  topic: 'Payment',
  sectors: ['shopping', 'automotive', 'finance'],
  words: {
    en: ['instalments', 'installment', 'pay later'],
    tr: ['taksitli ödeme', 'vade', 'taksit seçenekleri'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(2, 3, 20, 12), p)],
    details: [`M${2 + p.weight * 0.6} 7.6H${22 - p.weight * 0.6}`],
    cutouts: ['M0 7.6H24'],
    solid: [2, 9.5, 17].map((x) => path(rect(x, 17.6, 5, 3.4, 0.45), p)),
  };
}

export const options = { maxWeight: 2.5 };

/** Other drawings with the same meaning. The first one is the default. */
export const variants = {
  dots: {
    name: { en: 'Installments, dots', tr: 'Taksit, nokta' },
    words: { en: ['installment dots'], tr: ['taksit noktaları'] },
    draw,
  },
  'two-cards': {
    name: { en: 'Installments, two cards', tr: 'Taksit, iki kart' },
    words: { en: ['stacked cards'], tr: ['üst üste kart', 'iki kart'] },
    maxWeight: 2.3,
    draw: (p) => {
      const half = p.weight / 2;
      return {
        body: [path(rect(2, 8.6, 16, 11.8), maxRadius(p, 2.4))],
        details: ['M2 12.9H18'],
        cutouts: ['M0 12.9H20'],
        lines: [
          line(
            [
              [6 + half * 0.2, 6.2],
              [6 + half * 0.2, 3.6 + half],
              [22 - half, 3.6 + half],
              [22 - half, 15.4],
            ],
            maxRadius(p, 2.2),
          ),
        ],
      };
    },
  },
};

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'instalments', 'installments', 'pay in instalments', 'split payment', 'monthly payments',
    'pay later', 'payment plan', 'buy now pay later', 'instalment options', 'pay monthly',
    'credit terms', 'spread the cost', 'emi', 'cant pay it all now', 'split it',
    'four easy payments', 'how much a month', 'interest free', 'on credit', 'hire purchase',
    'pay in parts', 'pay over time', 'layaway', 'finance options', 'no money down',
  ],
  tr: [
    'taksit', 'taksitli ödeme', 'taksit seçenekleri', 'vade', 'vadeli ödeme', 'böl öde',
    'parça parça ödemek istiyorum', 'kaç taksit', 'peşin fiyatına taksit', 'aylık ödeme',
    'sonra öde', 'ödemeyi bölmek', 'taksit tablosu', 'ay ay ödeme', 'taksitle al',
    'hepsini birden ödeyemem', 'param şimdi yetmiyor', 'kaça bölebilirim', 'ayda ne öderim',
    'vade farkı var mı', 'bankama göre bölme', 'kredi kartına böl', 'ay ay öde',
    'şimdi al sonra öde', 'üçe böl', 'peşinatsız', 'faizsiz ödeme', 'veresiye', 'borcu aylara yay',
    'karta kaç ay', 'ödeme planım', 'bütçemi sarsmasın',
  ],
};
