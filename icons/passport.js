import { circle, path, rect } from '#draw';

export const about = {
  name: { en: 'Passport', tr: 'Pasaport' },
  topic: 'Travel',
  sectors: ['travel'],
  words: {
    en: ['visa', 'border control', 'travel document'],
    tr: ['vize', 'sınır kapısı', 'yurt dışına çıkış', 'seyahat belgesi'],
  },
};

export function draw(p) {
  return {
    body: [path(rect(4, 2, 16, 20), p)],
    details: p.simple
      ? [circle(12, 9.6, 3.2), 'M9 17.4H15']
      : [circle(12, 9.6, 3.6), 'M8.4 9.6H15.6', 'M9 17.4H15'],
  };
}

export const options = { maxWeight: 2.1 };

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'do i need a visa', 'documents for travelling', 'little booklet with stamps', 'customs',
    'immigration', 'embassy', 'consulate', 'cross the border', 'passport expired',
    'visa free countries', 'international id', 'passport control', 'e passport', 'passport',
    'biometric passport', 'electronic passport', 'travel document', 'identity document', 'id',
    'visa application', 'passport number', 'chip passport', 'renew passport', 'citizenship',
    'travel',
  ],
  tr: [
    'vize gerekiyor mu', 'yurt dışına çıkmak için gereken', 'hangi belgeler lazım',
    'vizesiz ülkeler', 'damga basılan defter', 'küçük bordo defter', 'yeşil pasaport',
    'konsolosluk', 'gümrük', 'uluslararası kimlik', 'yabancı kimlik', 'sınırdan geçmek',
    'pasaportumun süresi doldu', 'pasaport harcı', 'pasaport', 'e pasaport', 'biyometrik pasaport',
    'çipli pasaport', 'kimlik belgesi', 'seyahat belgesi', 'yurt dışı', 'vize başvurusu',
    'pasaport numarası', 'pasaport kontrolü belgesi', 'pasaport yenileme', 'elektronik pasaport',
    'uçuş belgesi', 'sınır belgesi', 'pasaport randevusu',
  ],
};
