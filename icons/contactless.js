export const about = {
  name: { en: 'Contactless', tr: 'Temassız' },
  topic: 'Payment',
  sectors: ['shopping', 'finance'],
  words: {
    en: ['contactless payment', 'tap to pay', 'nfc'],
    tr: ['temassız ödeme', 'kartı yaklaştır', 'telefonu okut'],
  },
};

export function draw() {
  return {
    lines: [
      'M5 9.4A5.6 5.6 0 0 1 5 14.6',
      'M9 7A10.4 10.4 0 0 1 9 17',
      'M13 4.8A14.6 14.6 0 0 1 13 19.2',
      'M17 2.8A18.6 18.6 0 0 1 17 21.2',
    ],
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'pay without inserting card', 'pay with my phone', 'pay with watch', 'no pin needed',
    'wave the card', 'touchless', 'tap and go', 'mobile payment', 'contactless limit',
    'curved waves', 'tap here', 'pass through gate', 'contactless', 'tap to pay',
    'contactless payment', 'near field', 'rfid', 'tap card', 'tap phone', 'wireless payment',
    'hold near reader', 'tap', 'contactless card',
  ],
  tr: [
    'kartımı takmadan ödeme', 'şifre girmeden öde', 'telefonla ödemek istiyorum', 'saatle ödeme',
    'kartı değdir', 'kartı uzat', 'kartı göster geç', 'turnikeden geç', 'dokunmadan',
    'yan yana kavisli çizgiler', 'yayılan dalgalar', 'mobil ödeme', 'otobüse kartla binmek',
    'temassız limiti', 'cüzdansız çıktım', 'temassız ödeme', 'nfc', 'temassız', 'kartı yaklaştır',
    'telefonu okut', 'dokundur öde', 'temassız kart', 'yakın alan iletişimi', 'cihazı yaklaştır',
    'temassız geçiş', 'etiket okut', 'pos cihazına yaklaştır', 'dalgalı işaret', 'şifresiz ödeme',
    'kart okutma',
  ],
};
