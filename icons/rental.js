import { circle } from '#draw';

export const about = {
  name: { en: 'Rental', tr: 'Kiralama' },
  topic: 'Vehicles',
  sectors: ['automotive'],
  words: {
    en: ['rent', 'key', 'leasing'],
    tr: ['araç kiralama', 'anahtar', 'ikame araç', 'yedek araç'],
  },
};

export function draw(p) {
  return {
    body: [circle(7.4, 16.6, 5.4)],
    dots: p.simple ? null : [],
    lines: [
      `M11.2 12.8L${p.roundCaps ? 20 : 21} ${p.roundCaps ? 4 : 3}`,
      p.roundCaps ? 'M16.6 7.4L19.6 10.4' : 'M16.4 7.6L20 11.2',
    ],
    selected: {
      dots: [circle(6.6, 17.4, 1.8)],
    },
  };
}

/** What people type when they look for this icon. Search uses it, the icon page does not show it. */
// prettier-ignore
export const phrases = {
  en: [
    'rental', 'key', 'car rental', 'car key', 'car hire', 'lease', 'rent', 'replacement car',
    'hire a car', 'courtesy car', 'car for the weekend', 'airport car pickup', 'borrow a vehicle',
    'per day rate', 'ignition key', 'key fob', 'temporary car', 'monthly rental',
    'drive without buying', 'loaner', 'let', 'reserve a car',
  ],
  tr: [
    'anahtar', 'kiralama', 'rent a car', 'araç kiralama', 'kiralık araç', 'araba kirala',
    'araç anahtarı', 'leasing', 'ikame araç', 'yedek araç', 'kiralamak istiyorum', 'günlük kiralık',
    'uzun dönem kiralama', 'araba anahtarı', 'emanet araç', 'kiralık',
    'arabam yok birkaç gün lazım', 'tatilde araba lazım', 'havalimanından araba al',
    'arabayı kaça veriyorsunuz günlük', 'oto kiralama', 'kontak anahtarı', 'kumandalı anahtar',
    'satın almadan kullan', 'geçici araç', 'şoförlü araç', 'haftalık araba', 'aylık kiralama',
    'kapı açan küçük metal',
  ],
};
