import { circle } from '#draw';

export const about = {
  name: { en: 'Scissors', tr: 'Makas' },
  topic: 'Clothing and care',
  sectors: ['fashion', 'cosmetics'],
  words: {
    en: ['cut', 'trim', 'barber', 'hairdresser', 'tailor'],
    tr: ['kes', 'kupon kes', 'berber', 'kuaför', 'terzi'],
  },
  aliases: { sfSymbols: ['scissors'] },
};

export function draw() {
  return {
    body: [circle(6, 18, 4), circle(18, 18, 4)],
    lines: ['M8 14.9L16.4 2.8M16 14.9L7.6 2.8'],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'need a haircut', 'hair cut', 'hair salon', 'shorten my trousers', 'cut and paste',
    'two finger holes', 'cut along the line', 'cut here', 'cut fabric', 'cut out part of video',
    'craft tool', 'clip coupon', 'scissors', 'cut', 'trim', 'crop', 'snip', 'clip', 'cutting tool',
    'shears', 'tailor', 'cut text', 'edit video', 'coupon cut',
  ],
  tr: [
    'saçımı kestireceğim', 'saç kesimi', 'saç tıraşı', 'terzilik', 'paçasını kısalttıracağım',
    'kes yapıştır', 'iki halkalı kesici', 'parmak geçirilen', 'kumaş kesmek', 'kağıdı ikiye böl',
    'videonun fazlasını at', 'okul makası', 'buradan kesiniz', 'paketi aç', 'indirim kuponu kes',
    'makas', 'kes', 'kırp', 'kesme', 'kupon kes', 'kuaför makası', 'terzi', 'dikiş', 'kağıt kesmek',
    'videoyu kes', 'metni kes', 'kısalt', 'el işi', 'berber', 'kesip al',
  ],
};
