import { capInset, ground, round } from '#draw';

export const about = {
  name: { en: 'Signature', tr: 'İmza' },
  topic: 'Time and documents',
  sectors: ['core'],
  words: {
    en: ['sign', 'e signature', 'sign the contract', 'handwriting'],
    tr: ['imzala', 'elektronik imza', 'sözleşme imzası', 'el yazısı'],
  },
  aliases: { sfSymbols: ['signature'] },
};

export function draw(p) {
  return {
    lines: [
      `M${round(2.4 + capInset(p))} 15.4C5.4 14.8 9.6 6.4 7.4 4.6C5 3 3.6 13.2 7.6 14.6C10.6 15.4 10.8 10.4 12.8 10.6C14.4 10.8 13 14.4 15.4 14.4C17 14.4 18 13 ${round(21.6 - capInset(p))} 13`,
      ground(p, 2.4, 21.6, 21.4),
    ],
  };
}

export const options = { maxWeight: 1.9 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'sign here', 'esign', 'digital signature', 'sign document', 'autograph', 'signed copy',
    'scribble', 'squiggle on a line', 'pen and line', 'initials', 'initial here',
    'draw your signature', 'contract signing', 'sign online', 'approval signature',
    'delivery signature', 'proof of delivery', 'email signature', 'wet signature', 'signed by',
  ],
  tr: [
    'imza at', 'imzamı at', 'islak imza', 'dijital imza', 'belgeyi imzala', 'sözleşmeyi imzala',
    'imza alanı', 'buraya imza at', 'parmağınla imzala', 'imzanızı çizin', 'kalemle atılan çizik',
    'kıvrımlı çizgi', 'paraf', 'onay imzası', 'teslim alan imzası', 'kargoyu imzayla teslim al',
    'imzalı ürün', 'imza günü', 'yazar imzası', 'kontrat', 'uzaktan imzala',
    'evrakı imzalayıp gönder', 'kabul ediyorum imzası', 'mail imzası', 'noter gibi onay',
    'adımı elle yaz',
  ],
};
