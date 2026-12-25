import { line, path, rect } from '#draw';

export const about = {
  name: { en: 'Wallet', tr: 'Cüzdan' },
  hint: { en: 'Balance kept on the site.', tr: 'Sitede duran bakiye.' },
  topic: 'Payment',
  sectors: ['shopping', 'automotive', 'finance'],
  words: { en: ['purse', 'balance'], tr: ['cüzdanım', 'bakiye'] },
  aliases: { sfSymbols: ['wallet.pass', 'wallet.bifold'] },
};

export function draw(p) {
  const half = p.weight / 2;
  return {
    body: [path(rect(2, 6.2, 20, 15.3), p)],
    lines: [
      line(
        [
          [4.2, 6.6],
          [17.4, 2.4 + half, 0.7],
          [17.4, 6.6],
        ],
        p,
      ),
    ],
    details: [
      p.sharp
        ? `M${22 - half} 11.2H15.4V16.5H${22 - half}`
        : `M${22 - half} 11.2H17.6A2.65 2.65 0 0 0 17.6 16.5H${22 - half}`,
    ],
    cutouts: [p.sharp ? 'M24 11.2H15.4V16.5H24' : 'M24 11.2H17.6A2.65 2.65 0 0 0 17.6 16.5H24'],
  };
}

export const options = { maxWeight: 2.3, underSign: { details: null, cutouts: null } };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'wallet', 'my wallet', 'my funds', 'purse', 'digital wallet', 'funds', 'store credit', 'top up',
    'add money', 'available balance', 'money', 'account credit', 'how much is left',
    'where did my refund go', 'pay from balance', 'billfold', 'put money in', 'low balance',
    'cash holder', 'cards and cash', 'spend my credit', 'leather fold', 'pocketbook',
    'my money here',
  ],
  tr: [
    'cüzdan', 'cüzdanım', 'bakiye', 'bakiyem', 'para cüzdanı', 'sitedeki param', 'hesaptaki para',
    'para yükle', 'para kesesi', 'ne kadar param kaldı', 'cüzdana yükle', 'kredi bakiyesi',
    'dijital cüzdan', 'portmone', 'iade param nereye geldi', 'sitede param var mı',
    'hesabıma para at', 'cepteki para', 'para çantası', 'cüzdanımdan öde', 'kalan tutar',
    'bakiye yetersiz', 'hesabımda ne var', 'kart ve para koyulan', 'harçlık', 'kese',
    'param nerede duruyor', 'deri katlanan şey', 'para çek', 'yüklediğim para',
  ],
};
