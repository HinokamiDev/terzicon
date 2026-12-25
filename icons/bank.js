import { maxRadius, path } from '#draw';

export const about = {
  name: { en: 'Bank', tr: 'Banka' },
  hint: { en: 'A bank transfer.', tr: 'Havale ve EFT.' },
  topic: 'Payment',
  sectors: ['finance'],
  words: { en: ['iban', 'bank account'], tr: ['banka hesabı', 'hesap numarası'] },
  aliases: { sfSymbols: ['building.columns'] },
};

export function draw(p) {
  return {
    body: [
      path(
        [
          [12, 2, 0.5],
          [21.8, 7.2, 0.5],
          [21.8, 10],
          [2.2, 10],
          [2.2, 7.2, 0.5],
        ],
        maxRadius(p, 1.5),
      ),
    ],
    lines: [
      'M6 10V17.6M12 10V17.6M18 10V17.6',
      `M${p.roundCaps ? 3.2 : 2.2} ${22 - p.weight / 2}H${p.roundCaps ? 20.8 : 21.8}`,
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'bank', 'bank account', 'bank transfer', 'wire transfer', 'banking', 'bank building',
    'institution', 'account number', 'direct debit', 'pay by transfer', 'columns building',
    'send money to account', 'where to deposit', 'building with pillars', 'branch',
    'savings account place', 'money transfer', 'routing number', 'treasury', 'our account details',
    'get a loan', 'greek temple shape',
  ],
  tr: [
    'banka', 'banka hesabı', 'havale', 'eft', 'iban', 'hesap numarası', 'banka binası',
    'sütunlu bina', 'havale ile ödeme', 'para transferi', 'bankaya yatır', 'hesaba gönder',
    'banka bilgileri', 'finans kurumu', 'para göndereceğim', 'dekont', 'hesaba yatırayım', 'teller',
    'fast ile gönder', 'swift', 'vezne', 'şube bankacılığı', 'paramın durduğu yer',
    'direkleri olan bina', 'müze gibi bina', 'atm', 'kredi çekmek istiyorum', 'hesap bilgilerimiz',
    'mevduat', 'parayı nereye yatırayım', 'para çıkışı yap',
  ],
};
