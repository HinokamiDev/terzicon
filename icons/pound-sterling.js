import { circle } from '#draw';

export const about = {
  name: { en: 'Pound sterling', tr: 'Sterlin' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: {
    en: ['pound', 'gbp', 'british currency'],
    tr: ['ingiliz parası', 'sterlin kuru', 'paund'],
  },
  aliases: { sfSymbols: ['sterlingsign.circle', 'sterlingsign'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M15.4 9.2A3 3 0 0 0 9.8 9.8C9.8 12.4 11 14 9 17H15.6', 'M8.4 12.8H13.4'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pound sign', 'quid', 'british pound', 'uk currency', 'english money', 'l with a line',
    'price in pounds', 'pay in pounds', 'sterling', 'gbp rate', 'convert to pounds',
    'how many pounds', 'pound symbol', 'pounds balance', 'uk prices', 'london money',
    'currency of britain', 'show in gbp', 'sterling account',
  ],
  tr: [
    'sterlin işareti', 'pound', 'paunt', 'ingiltere parası', 'ingiliz lirası',
    'l şeklinde para işareti', 'çizgili l harfi', 'sterlin ne kadar', 'kaç sterlin',
    'sterlinle öde', 'fiyatları sterlin göster', 'sterline çevir', 'britanya para birimi',
    'londra fiyatı', 'ingiltere döviz', 'gbp kuru', 'sterlin hesabı', 'sterlin al bozdur',
    'birleşik krallık parası', 'pound sembolü', 'ingiltere için para birimi', 'sterlin seç',
    'fiyat sterlin', 'paund kaç lira', 'sterlin bakiyesi', 'ingiltereye giderken para',
  ],
};
