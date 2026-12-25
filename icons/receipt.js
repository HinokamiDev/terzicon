import { circle, maxRadius, path, round } from '#draw';

export const about = {
  name: { en: 'Receipt', tr: 'Kasa fişi' },
  topic: 'Payment',
  sectors: ['shopping', 'food', 'finance'],
  words: {
    en: ['sales slip', 'till receipt', 'proof of purchase', 'bill'],
    tr: ['fiş', 'yazar kasa fişi', 'alışveriş fişi', 'adisyon', 'satış fişi'],
  },
};

/** Narrow till slip with the coin that was paid; the invoice is a full sheet of rows. */
export function draw(p) {
  const tear = p.roundCaps ? 0.35 : 0;
  return {
    body: [
      path(
        [
          [2.4, 2],
          [15.6, 2],
          [15.6, 22, tear],
          [12.3, 19.6, tear],
          [9, 22, tear],
          [5.7, 19.6, tear],
          [2.4, 22, tear],
        ],
        maxRadius(p, 2),
      ),
    ],
    details: ['M6.4 6.6H11.6M6.4 10.4H8.4'],
    gap: [circle(16.8, 15.6, 6.6), 'M11.6 15V24H24V15z'],
    lines: [circle(16.8, 15.6, round(5 - p.weight / 2))],
    solid: ['M15.9 14H17.7V17.2H15.9z'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'receipt', 'till receipt', 'sales slip', 'proof of purchase', 'shop receipt',
    'i lost my receipt', 'keep the receipt', 'print receipt', 'expense receipt', 'scan a receipt',
    'bill at the restaurant', 'small paper from the cashier', 'grocery receipt', 'paid slip',
    'total on the receipt', 'send my receipt', 'they gave me no receipt', 'need it for a return',
    'long paper from the till', 'paper with zigzag bottom', 'what i paid for', 'thermal paper',
    'itemized list of purchases', 'my receipts', 'email me the slip', 'chit', 'gas receipt',
    'upload your receipt',
  ],
  tr: [
    'kasa fişi', 'fiş', 'yazar kasa fişi', 'alışveriş fişi', 'fişimi kaybettim', 'fişi sakla',
    'fiş yazdır', 'market fişi', 'masraf fişi', 'fiş tara', 'adisyon', 'hesap fişi', 'satış fişi',
    'fiş getir', 'fiş yükle', 'kasiyerin verdiği kağıt', 'fişteki toplam', 'fiş no',
    'fiş vermediler', 'iade için fiş lazım', 'kasadan çıkan uzun kağıt', 'altı tırtıklı kağıt',
    'ne aldığımı gösteren kağıt', 'fiş kesmek', 'termal kağıt', 'e arşiv fişi', 'fişlerim',
    'alışveriş dökümü', 'ödediğimin kanıtı', 'benzin fişi', 'fişle çekilişe katıl',
  ],
};
