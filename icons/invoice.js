import { path } from '#draw';

export const about = {
  name: { en: 'Invoice', tr: 'Fatura' },
  hint: { en: 'An invoice or receipt.', tr: 'Fatura ya da fiş.' },
  topic: 'Payment',
  sectors: ['shopping', 'logistics', 'finance'],
  words: {
    en: ['receipt', 'bill', 'order summary'],
    tr: ['fiş', 'makbuz', 'sipariş özeti', 'e-fatura', 'fatura ödeme'],
  },
};

export function draw(p, behindSign) {
  const tear = p.roundCaps ? 0.35 : 0;
  // Behind a sign the torn edge stops after one tooth and the short rows stay clear of the sign.
  const right = behindSign
    ? [[20, 19.8, 0]]
    : [
        [20, 22, tear],
        [17.33, 19.8, tear],
        [14.67, 22, tear],
      ];
  const paper = [
    [4, 2],
    [20, 2],
    ...right,
    [12, 19.8, tear],
    [9.33, 22, tear],
    [6.67, 19.8, tear],
    [4, 22, tear],
  ];
  const rows = p.roundCaps
    ? 'M8.2 6.8H15.8M8.2 10.6H15.8M8.2 14.4H12.2'
    : 'M8 7H16M8 11H16M8 15H12.6';
  const fewRows = behindSign ? 'M8.2 7.4H15.8M8.2 11.8H11' : 'M8.2 7.6H15.8M8.2 12.6H12.6';
  return { body: [path(paper, p)], details: [p.simple || behindSign ? fewRows : rows] };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'invoice', 'receipt', 'bill', 'billing', 'my invoices', 'order summary', 'proof of purchase',
    'sales receipt', 'download invoice', 'statement', 'billing details', 'till receipt',
    'need it for expenses', 'lost my receipt', 'for my accountant', 'tax document', 'vat number',
    'what did i pay', 'paper slip', 'company invoice', 'payment record', 'tab', 'prove i bought it',
    'zigzag paper',
  ],
  tr: [
    'fatura', 'fiş', 'makbuz', 'dekont', 'satış fişi', 'faturalarım', 'fatura bilgileri',
    'e fatura', 'sipariş özeti', 'hesap dökümü', 'alışveriş fişi', 'faturamı indirmek istiyorum',
    'ödeme belgesi', 'kesilen fatura', 'zikzak kenarlı kağıt', 'kağıdı kayboldu',
    'şirkete kesilecek', 'muhasebeye lazım', 'gider belgesi', 'vergi numarası gir', 'kasa fişi',
    'hesap özeti', 'adisyon', 'alındı belgesi', 'ne ödediğimi göster', 'harcamayı belgelemek',
    'irsaliye', 'garanti için belge', 'uzun dar kağıt', 'kurumsal belge kes', 'alındı',
    'ödediğimin kanıtı',
  ],
};
