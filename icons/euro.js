import { circle } from '#draw';

export const about = {
  name: { en: 'Euro', tr: 'Euro' },
  topic: 'Payment',
  sectors: ['finance', 'travel'],
  words: { en: ['eur', 'european currency'], tr: ['avro', 'euro kuru', 'avrupa parası'] },
  aliases: { sfSymbols: ['eurosign.circle', 'eurosign'] },
};

export function draw() {
  return {
    body: [circle(12, 12, 10)],
    details: ['M16.2 8.3A5.2 5.2 0 1 0 16.2 15.7', 'M6.4 10.6H12.6M6.4 13.4H12.6'],
  };
}

export const options = { maxWeight: 2.3 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'euro sign', 'euro symbol', 'c with two lines', 'e with two lines', 'eurozone',
    'european union money', 'euros', 'pay in euros', 'price in euros', 'convert to euros',
    'how much in euros', 'euro rate', 'euro account', 'euro zone currency', 'money in europe',
    'german currency', 'change to euros', 'europe payment', 'single currency', 'european money',
  ],
  tr: [
    'euro işareti', 'avro işareti', 'avrupa para birimi', 'iki çizgili e harfi',
    'iki çizgili c harfi', 'euro kaç tl', 'euro kaç lira', 'euro ne kadar oldu', 'euro al',
    'euro bozdur', 'euro hesabı', 'euro ile öde', 'euro cinsinden fiyat', 'avrupa birliği parası',
    'almanya parası', 'avrupaya para gönder', 'euro fiyatı', 'vize ücreti',
    'avrupa seyahati bütçesi', 'euroya çevir', 'gurbetçi parası', 'avro kuru', 'euro yükseldi mi',
    'avrupa ülkeleri ödeme',
  ],
};
